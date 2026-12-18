import type { APIRoute } from 'astro';
import { SERVICES, WORKSHOPS_2027 } from '../../data/catalog';
import {
  buildEmailActionButtons,
  buildEmailHeader,
  createSmtpContext,
  escapeHtml,
  formatPhoneDigits,
  getModalityLabel,
  resolveSiteOrigin,
} from '../../lib/bookingEmail';
import {
  decodeReceiptToken,
  encodeReceiptToken,
  signBookingToken,
  verifyBookingToken,
} from '../../lib/receiptToken';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const tokenParam = typeof body?.d === 'string' ? body.d.trim() : '';
    const sigParam = typeof body?.sig === 'string' ? body.sig.trim() : '';

    if (!verifyBookingToken(tokenParam, sigParam)) {
      return new Response(JSON.stringify({ error: 'invalid_signature' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const decoded = decodeReceiptToken(tokenParam);
    if (!decoded || !decoded.email || !decoded.ref) {
      return new Response(JSON.stringify({ error: 'invalid_token' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const smtp = createSmtpContext();
    if (!smtp) {
      return new Response(JSON.stringify({ error: 'missing_smtp' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const siteOrigin = resolveSiteOrigin(request);
    const matchedService = decoded.service
      ? SERVICES.find((s) => s.id === decoded.service)
      : undefined;
    const matchedWorkshop = decoded.workshopId
      ? WORKSHOPS_2027.find((w) => w.id === decoded.workshopId)
      : undefined;
    const isWorkshop = Boolean(decoded.workshopId || matchedWorkshop);
    const serviceName = isWorkshop
      ? matchedWorkshop?.title || decoded.service || 'Taller Pepa Fuentes'
      : matchedService?.name || decoded.service || 'Sesión Tarot / Reiki';

    const modalityLabel = getModalityLabel(decoded.modality);
    const priceText = decoded.price ? `${decoded.price} €` : 'Consultar';

    const verifiedToken = encodeReceiptToken({
      ...decoded,
      status: `Pago verificado (${decoded.payment || 'Manual'}) · Confirmado por Pepa`,
    });
    const verifiedSig = signBookingToken(verifiedToken);
    const receiptUrl = `${siteOrigin}/comprobante?d=${encodeURIComponent(verifiedToken)}`;
    const scheduleUrl = !isWorkshop
      ? `${siteOrigin}/fijar-cita?d=${encodeURIComponent(verifiedToken)}&sig=${encodeURIComponent(verifiedSig)}`
      : '';
    const calendarUrl = isWorkshop && decoded.workshopId
      ? `${siteOrigin}/api/calendar?w=${encodeURIComponent(decoded.workshopId)}&ref=${encodeURIComponent(decoded.ref)}`
      : '';

    const waClientDigits = formatPhoneDigits(decoded.phone);
    const waClientUrl = waClientDigits
      ? `https://wa.me/${waClientDigits}?text=${encodeURIComponent(
          isWorkshop
            ? `Hola ${decoded.name}, soy Pepa Fuentes. ¡He recibido tu pago y tu plaza en ${serviceName} está confirmada!`
            : `Hola ${decoded.name}, soy Pepa Fuentes. ¡He recibido tu pago de ${serviceName} (${modalityLabel})! ¿Qué día y hora te vendría mejor para la sesión?`,
        )}`
      : 'https://wa.me/34663885683';

    const waPepaUrl = `https://wa.me/34663885683?text=${encodeURIComponent(
      isWorkshop
        ? `Hola Pepa, soy ${decoded.name}. Ya he recibido la confirmación de mi pago para ${serviceName} (Ref ${decoded.ref}).`
        : `Hola Pepa, soy ${decoded.name}. Ya he recibido la confirmación de mi pago de ${serviceName} (Ref ${decoded.ref}). ¿Qué día y hora concretamos?`,
    )}`;

    const clientIntro = isWorkshop
      ? `¡Gracias, <strong>${escapeHtml(decoded.name)}</strong>! Pepa ha confirmado la recepción de tu pago por <strong>${escapeHtml(decoded.payment || 'Bizum / Transferencia')}</strong>. Tu plaza en el taller <strong>${escapeHtml(serviceName)}</strong> queda confirmada.`
      : `¡Gracias, <strong>${escapeHtml(decoded.name)}</strong>! Pepa ha confirmado la recepción de tu pago por <strong>${escapeHtml(decoded.payment || 'Bizum / Transferencia')}</strong>. Tu reserva está activa y <strong>lista para concretar día y hora por WhatsApp</strong>.`;

    const clientButtons = buildEmailActionButtons([
      { url: waPepaUrl, label: 'Concretar por WhatsApp', variant: 'primary' },
      { url: receiptUrl, label: 'Comprobante', variant: 'secondary' },
      ...(calendarUrl
        ? [{ url: calendarUrl, label: 'Añadir al calendario', variant: 'outline' as const }]
        : []),
    ]);

    const clientHtml = `
      <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
        <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
          ${buildEmailHeader(siteOrigin, 'Pepa Fuentes · Tarot & Reiki', isWorkshop ? 'Pago y plaza confirmados' : '¡Pago confirmado!')}
          <div style="padding:26px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
            <p style="margin:0 0 18px;">${clientIntro}</p>
            <div style="background:#FBF5E8; border:1px solid #eadec6; border-radius:14px; padding:16px 18px; margin-bottom:6px;">
              <table style="width:100%; border-collapse:collapse;">
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Referencia</td><td style="padding:6px 0; font-weight:700; color:#C47447; border-bottom:1px solid #efe4cf;">${escapeHtml(decoded.ref)}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Servicio</td><td style="padding:6px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(serviceName)}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Modalidad</td><td style="padding:6px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(modalityLabel)}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Importe</td><td style="padding:6px 0; font-weight:700; border-bottom:1px solid #efe4cf;">${escapeHtml(priceText)}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Método de pago</td><td style="padding:6px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(decoded.payment || 'No especificado')}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b;">Estado</td><td style="padding:6px 0; font-weight:700; color:#284231;">${isWorkshop ? 'Pago verificado · Plaza confirmada' : 'Pago verificado · Pendiente de fijar cita'}</td></tr>
              </table>
            </div>
            ${clientButtons}
            <p style="margin:0; font-size:12px; color:#66756b; border-top:1px solid #eee4d1; padding-top:14px;">
              Recuerda: cambio de día gratuito hasta 24 horas antes. Correo automático de notificaciones; para cualquier duda, escribe a <a href="mailto:pepa.tarotyreiki@gmail.com" style="color:#C47447; font-weight:600;">pepa.tarotyreiki@gmail.com</a> o por WhatsApp.
            </p>
          </div>
        </div>
      </div>
    `;

    const ownerButtons = isWorkshop
      ? buildEmailActionButtons([
          { url: waClientUrl, label: `WhatsApp con ${decoded.name}`, variant: 'primary' },
          { url: receiptUrl, label: 'Comprobante', variant: 'secondary' },
          ...(calendarUrl ? [{ url: calendarUrl, label: 'Añadir al calendario', variant: 'outline' as const }] : []),
        ])
      : buildEmailActionButtons([
          { url: scheduleUrl, label: 'Fijar cita', variant: 'primary' },
          { url: waClientUrl, label: `WhatsApp con ${decoded.name}`, variant: 'secondary' },
          { url: receiptUrl, label: 'Comprobante', variant: 'outline' },
        ]);

    const ownerHtml = `
      <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
        <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
          ${buildEmailHeader(siteOrigin, 'Pago verificado', serviceName)}
          <div style="padding:26px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
            <p style="margin:0 0 18px; padding:12px 16px; background:#FBF5E8; border-left:4px solid #284231; border-radius:8px;">
              <strong>Pago confirmado:</strong> Has verificado el cobro de <strong>${escapeHtml(priceText)}</strong> (${escapeHtml(decoded.payment || 'Manual')}) y ya hemos enviado el correo de confirmación a <strong>${escapeHtml(decoded.name)}</strong>. ${isWorkshop ? '' : 'Ya puedes pulsar <strong>Fijar cita</strong> cuando acordéis el día y la hora.'}
            </p>
            <div style="background:#FBF5E8; border:1px solid #eadec6; border-radius:14px; padding:16px 18px; margin-bottom:18px;">
              <table style="width:100%; border-collapse:collapse;">
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Referencia</td><td style="padding:6px 0; font-weight:700; color:#C47447; border-bottom:1px solid #efe4cf;">${escapeHtml(decoded.ref)}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Cliente</td><td style="padding:6px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(decoded.name)} (${escapeHtml(decoded.phone)})</td></tr>
                <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Importe</td><td style="padding:6px 0; font-weight:700; border-bottom:1px solid #efe4cf;">${escapeHtml(priceText)}</td></tr>
                <tr><td style="padding:6px 0; color:#66756b;">Estado</td><td style="padding:6px 0; font-weight:700;">Pago verificado</td></tr>
              </table>
            </div>
            ${ownerButtons}
          </div>
        </div>
      </div>
    `;

    const [clientResult, ownerResult] = await Promise.allSettled([
      smtp.transporter.sendMail({
        from: smtp.fromEmail,
        to: decoded.email,
        replyTo: smtp.ownerEmail,
        subject: `Pago confirmado · ${serviceName} (${decoded.ref})`,
        html: clientHtml,
      }),
      smtp.transporter.sendMail({
        from: smtp.fromEmail,
        to: smtp.ownerEmail,
        replyTo: decoded.email,
        subject: `[Pago confirmado · ${decoded.payment || 'Manual'}] ${serviceName} · ${decoded.name} (${decoded.ref})`,
        html: ownerHtml,
      }),
    ]);

    const clientSent = clientResult.status === 'fulfilled';
    const ownerSent = ownerResult.status === 'fulfilled';

    return new Response(
      JSON.stringify({
        sent: clientSent || ownerSent,
        clientSent,
        ownerSent,
        scheduleUrl,
        receiptUrl,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch {
    return new Response(JSON.stringify({ error: 'server_error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
