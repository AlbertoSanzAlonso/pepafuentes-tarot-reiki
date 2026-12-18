import type { APIRoute } from 'astro';
import {
  buildEmailActionButtons,
  buildEmailHeader,
  createSmtpContext,
  escapeHtml,
  formatPhoneDigits,
  getModalityLabel,
  resolveSiteOrigin,
} from '../../lib/bookingEmail';
import { encodeReceiptToken, signBookingToken } from '../../lib/receiptToken';

export const prerender = false;

interface NotifyBookingBody {
  ref?: string;
  name?: string;
  email?: string;
  phone?: string;
  birthdate?: string;
  serviceId?: string;
  serviceName?: string;
  modality?: string;
  price?: number;
  paymentLabel?: string;
  paymentStatusNote?: string;
  requiresPaymentVerification?: boolean;
  isWorkshop?: boolean;
  workshopTitle?: string;
  workshopDate?: string;
  workshopHour?: string;
  workshopDateISO?: string;
}

type NormalizedBooking = Required<
  Pick<NotifyBookingBody, 'ref' | 'name' | 'email' | 'phone' | 'serviceName'>
> &
  NotifyBookingBody;

function buildBookingToken(data: NormalizedBooking): string {
  const workshopId = data.isWorkshop
    ? (data.serviceId || '').replace(/^taller-/, '').trim()
    : '';
  const serviceValue =
    !data.isWorkshop && data.serviceId ? data.serviceId : data.serviceName;

  return encodeReceiptToken({
    ref: data.ref,
    name: data.name,
    email: data.email,
    phone: data.phone,
    service: serviceValue,
    modality: data.modality || '',
    price: typeof data.price === 'number' ? String(data.price) : '',
    payment: data.paymentLabel || '',
    status: data.paymentStatusNote || 'Reserva registrada',
    birthdate: data.birthdate || '',
    workshopId,
  });
}

function buildCalendarUrl(siteOrigin: string, data: NormalizedBooking): string {
  if (!data.isWorkshop) return '';
  const workshopId = (data.serviceId || '').replace(/^taller-/, '').trim();
  if (workshopId) {
    return `${siteOrigin}/api/calendar?w=${encodeURIComponent(workshopId)}&ref=${encodeURIComponent(data.ref)}`;
  }
  const params = new URLSearchParams({
    title: `${data.workshopTitle || data.serviceName} · Pepa Fuentes`,
    dateISO: data.workshopDateISO || '',
    time: data.workshopHour || '',
    ref: data.ref,
  });
  return `${siteOrigin}/api/calendar?${params.toString()}`;
}

function buildWorkshopRows(data: NormalizedBooking): string {
  if (!data.isWorkshop) return '';
  const courseName = data.workshopTitle || data.serviceName;
  return `
    <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Curso / Taller</td><td style="padding:6px 0; font-weight:700; border-bottom:1px solid #efe4cf;">${escapeHtml(courseName)}</td></tr>
    ${data.workshopDate ? `<tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Fecha</td><td style="padding:6px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(data.workshopDate)}</td></tr>` : ''}
    ${data.workshopHour ? `<tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Hora</td><td style="padding:6px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(data.workshopHour)}</td></tr>` : ''}
    <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Lugar</td><td style="padding:6px 0; border-bottom:1px solid #efe4cf;">Viveros de Empresas, Sala 9 (Alhaurín de la Torre)</td></tr>
  `;
}

function buildOwnerEmailHtml(
  siteOrigin: string,
  receiptUrl: string,
  calendarUrl: string,
  scheduleUrl: string,
  confirmPaymentUrl: string,
  data: NormalizedBooking,
): string {
  const modalityLabel = getModalityLabel(data.modality);
  const priceText = typeof data.price === 'number' ? `${data.price} €` : 'Consultar';
  const waDigits = formatPhoneDigits(data.phone);
  const waClientUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        data.isWorkshop
          ? `Hola, soy Pepa Fuentes. He recibido tu inscripción al ${data.workshopTitle || data.serviceName}${data.workshopDate ? ` del ${data.workshopDate}` : ''}. ¡Te esperamos!`
          : `Hola, soy Pepa Fuentes. He recibido tu reserva de ${data.serviceName} (${modalityLabel}). ¿Qué día y hora te vendría mejor para la sesión?`,
      )}`
    : `https://wa.me/34663885683`;

  const isPendingPayment = Boolean(data.requiresPaymentVerification && confirmPaymentUrl);
  const eyebrow = isPendingPayment
    ? 'Pago pendiente de verificación'
    : data.isWorkshop
      ? 'Nueva inscripción a taller'
      : 'Nueva reserva · Pendiente de cita';
  const headerTitle = data.isWorkshop ? data.workshopTitle || data.serviceName : data.serviceName;
  const statusBanner = isPendingPayment
    ? `<strong>Estado:</strong> El cliente indica que ha enviado el pago por <strong>${escapeHtml(data.paymentLabel || 'Bizum / Transferencia')}</strong> (${escapeHtml(priceText)}). Comprueba en tu banco o Bizum que lo has recibido y pulsa <strong>Confirmar pago recibido</strong> para activar la cita y avisar al cliente.`
    : data.isWorkshop
      ? `<strong>Estado:</strong> Plaza reservada para el taller (${escapeHtml(data.workshopDate || '')}${data.workshopHour ? ` · ${escapeHtml(data.workshopHour)}` : ''}).`
      : `<strong>Estado:</strong> Pendiente de fijar día y hora. Puedes concretarlo con el cliente y pulsar <strong>Fijar cita</strong> para enviarle la confirmación.`;

  const actionButtons = isPendingPayment
    ? buildEmailActionButtons([
        { url: confirmPaymentUrl, label: 'Confirmar pago recibido', variant: 'primary' },
        { url: waClientUrl, label: `WhatsApp con ${data.name}`, variant: 'secondary' },
        { url: receiptUrl, label: 'Comprobante', variant: 'outline' },
      ])
    : data.isWorkshop
      ? buildEmailActionButtons([
          { url: waClientUrl, label: `WhatsApp con ${data.name}`, variant: 'primary' },
          { url: receiptUrl, label: 'Comprobante', variant: 'secondary' },
          { url: calendarUrl, label: 'Añadir al calendario', variant: 'outline' },
        ])
      : buildEmailActionButtons([
          { url: scheduleUrl, label: 'Fijar cita', variant: 'primary' },
          { url: waClientUrl, label: `WhatsApp con ${data.name}`, variant: 'secondary' },
          { url: receiptUrl, label: 'Comprobante', variant: 'outline' },
        ]);

  return `
    <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
        ${buildEmailHeader(siteOrigin, eyebrow, headerTitle)}
        <div style="padding:26px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
          <p style="margin:0 0 18px; padding:12px 16px; background:#FBF5E8; border-left:4px solid #C47447; border-radius:8px;">
            ${statusBanner}
          </p>
          <div style="background:#FBF5E8; border:1px solid #eadec6; border-radius:14px; padding:16px 18px; margin-bottom:18px;">
            <table style="width:100%; border-collapse:collapse;">
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Referencia</td><td style="padding:6px 0; font-weight:700; color:#C47447; border-bottom:1px solid #efe4cf;">${escapeHtml(data.ref)}</td></tr>
              ${buildWorkshopRows(data)}
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Modalidad</td><td style="padding:6px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(modalityLabel)}</td></tr>
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Importe</td><td style="padding:6px 0; font-weight:700; border-bottom:1px solid #efe4cf;">${escapeHtml(priceText)}</td></tr>
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Método de pago</td><td style="padding:6px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(data.paymentLabel || 'No especificado')}</td></tr>
              <tr><td style="padding:6px 0; color:#66756b;">Estado pago</td><td style="padding:6px 0;">${escapeHtml(data.paymentStatusNote || 'Reserva registrada')}</td></tr>
            </table>
          </div>
          <h2 style="margin:0 0 10px; font-size:15px; color:#284231; font-family:Georgia,serif;">Datos del cliente</h2>
          <table style="width:100%; border-collapse:collapse;">
            <tr><td style="padding:5px 0; color:#66756b;">Nombre</td><td style="padding:5px 0; font-weight:600;">${escapeHtml(data.name)}</td></tr>
            <tr><td style="padding:5px 0; color:#66756b;">Teléfono</td><td style="padding:5px 0; font-weight:600;">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding:5px 0; color:#66756b;">Email</td><td style="padding:5px 0;"><a href="mailto:${escapeHtml(data.email)}" style="color:#C47447;">${escapeHtml(data.email)}</a></td></tr>
            ${data.birthdate ? `<tr><td style="padding:5px 0; color:#66756b;">Fecha nacimiento</td><td style="padding:5px 0;">${escapeHtml(data.birthdate)}</td></tr>` : ''}
          </table>
          ${actionButtons}
        </div>
      </div>
    </div>
  `;
}

function buildClientEmailHtml(
  siteOrigin: string,
  receiptUrl: string,
  calendarUrl: string,
  data: NormalizedBooking,
): string {
  const modalityLabel = getModalityLabel(data.modality);
  const priceText = typeof data.price === 'number' ? `${data.price} €` : 'Consultar';
  const waPepaUrl = `https://wa.me/34663885683?text=${encodeURIComponent(
    data.isWorkshop
      ? `Hola Pepa, soy ${data.name} y acabo de reservar plaza en ${data.workshopTitle || data.serviceName}${data.workshopDate ? ` (${data.workshopDate})` : ''}.`
      : `Hola Pepa, soy ${data.name} y acabo de reservar ${data.serviceName} (${modalityLabel}). Quedo pendiente para concretar día y hora.`,
  )}`;

  const isPendingPayment = Boolean(data.requiresPaymentVerification);
  const introText = isPendingPayment
    ? `Hemos recibido tu solicitud de reserva con pago por <strong>${escapeHtml(data.paymentLabel || 'Bizum / Transferencia')}</strong>. Tu reserva queda <strong>pendiente de que Pepa confirme la recepción del pago</strong>; en cuanto lo verifique recibirás el correo de confirmación para concretar el día y la hora.`
    : data.isWorkshop
      ? `Hemos recibido correctamente tu inscripción al taller <strong>${escapeHtml(data.workshopTitle || data.serviceName)}</strong>. Aquí tienes el resumen con la fecha, hora y el enlace para guardarlo en tu calendario.`
      : `Hemos recibido correctamente tu solicitud de reserva. Tu cita queda <strong>pendiente de concretar día y hora por WhatsApp</strong> con Pepa.`;

  const actionButtons = buildEmailActionButtons([
    { url: waPepaUrl, label: 'Escribir por WhatsApp', variant: 'primary' },
    ...(!isPendingPayment
      ? [{ url: receiptUrl, label: 'Comprobante', variant: 'secondary' as const }]
      : []),
    ...(!isPendingPayment && calendarUrl
      ? [{ url: calendarUrl, label: 'Añadir al calendario', variant: 'outline' as const }]
      : []),
  ]);

  const headerTitle = isPendingPayment
    ? 'Pago pendiente de verificación'
    : data.isWorkshop
      ? 'Inscripción a taller confirmada'
      : 'Comprobante de tu reserva';
  const statusText = isPendingPayment
    ? 'Pendiente de confirmar pago'
    : data.isWorkshop
      ? 'Plaza reservada'
      : 'Pendiente de fijar día y hora';

  return `
    <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
        ${buildEmailHeader(siteOrigin, 'Pepa Fuentes · Tarot & Reiki', headerTitle)}
        <div style="padding:26px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
          <p style="margin:0 0 12px;">Hola <strong>${escapeHtml(data.name)}</strong>,</p>
          <p style="margin:0 0 18px;">${introText}</p>
          <div style="background:#FBF5E8; border:1px solid #eadec6; border-radius:14px; padding:16px 18px; margin-bottom:6px;">
            <table style="width:100%; border-collapse:collapse;">
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Referencia</td><td style="padding:6px 0; font-weight:700; color:#C47447; border-bottom:1px solid #efe4cf;">${escapeHtml(data.ref)}</td></tr>
              ${
                data.isWorkshop
                  ? buildWorkshopRows(data)
                  : `<tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Servicio</td><td style="padding:6px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(data.serviceName)}</td></tr>`
              }
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Modalidad</td><td style="padding:6px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(modalityLabel)}</td></tr>
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Importe</td><td style="padding:6px 0; font-weight:700; border-bottom:1px solid #efe4cf;">${escapeHtml(priceText)}</td></tr>
              <tr><td style="padding:6px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Método de pago</td><td style="padding:6px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(data.paymentLabel || 'No especificado')}</td></tr>
              <tr><td style="padding:6px 0; color:#66756b;">Estado</td><td style="padding:6px 0; font-weight:600;">${statusText}</td></tr>
            </table>
          </div>
          ${actionButtons}
          <p style="margin:0; font-size:12px; color:#66756b; border-top:1px solid #eee4d1; padding-top:14px;">
            Recuerda: cambio de día gratuito hasta 24 horas antes. Correo automático de notificaciones; para responder o cualquier duda, escribe a <a href="mailto:pepa.tarotyreiki@gmail.com" style="color:#C47447; font-weight:600;">pepa.tarotyreiki@gmail.com</a> o por WhatsApp.
          </p>
        </div>
      </div>
    </div>
  `;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as NotifyBookingBody;
    const ref = body.ref?.trim() || '';
    const name = body.name?.trim() || '';
    const email = body.email?.trim() || '';
    const phone = body.phone?.trim() || '';
    const serviceName = body.serviceName?.trim() || 'Sesión Tarot / Reiki';

    if (!ref || !name || !email || !phone) {
      return new Response(JSON.stringify({ sent: false, error: 'missing_fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const smtp = createSmtpContext();
    if (!smtp) {
      return new Response(JSON.stringify({ sent: false, reason: 'missing_smtp_pass' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const siteOrigin = resolveSiteOrigin(request);
    const normalized: NormalizedBooking = { ...body, ref, name, email, phone, serviceName };
    const token = buildBookingToken(normalized);
    const signature = signBookingToken(token);
    const receiptUrl = `${siteOrigin}/comprobante?d=${token}`;
    const calendarUrl = buildCalendarUrl(siteOrigin, normalized);
    const scheduleUrl = !normalized.isWorkshop
      ? `${siteOrigin}/fijar-cita?d=${encodeURIComponent(token)}&sig=${encodeURIComponent(signature)}`
      : '';
    const confirmPaymentUrl = normalized.requiresPaymentVerification
      ? `${siteOrigin}/confirmar-pago?d=${encodeURIComponent(token)}&sig=${encodeURIComponent(signature)}`
      : '';

    const subjectLabel = normalized.isWorkshop
      ? normalized.workshopTitle || serviceName
      : serviceName;

    const ownerSubject = normalized.requiresPaymentVerification
      ? `[Confirmar pago · ${normalized.paymentLabel || 'Manual'}] ${subjectLabel} · ${name} (${ref})`
      : normalized.isWorkshop
        ? `[Taller] ${subjectLabel} · ${name} (${ref})`
        : `[Pendiente de cita] ${subjectLabel} · ${name} (${ref})`;

    const clientSubject = normalized.requiresPaymentVerification
      ? `Reserva pendiente de confirmación de pago · ${subjectLabel} (${ref})`
      : `Comprobante de tu reserva · ${subjectLabel} (${ref})`;

    const [ownerResult, clientResult] = await Promise.allSettled([
      smtp.transporter.sendMail({
        from: smtp.fromEmail,
        to: smtp.ownerEmail,
        replyTo: email,
        subject: ownerSubject,
        html: buildOwnerEmailHtml(siteOrigin, receiptUrl, calendarUrl, scheduleUrl, confirmPaymentUrl, normalized),
      }),
      smtp.transporter.sendMail({
        from: smtp.fromEmail,
        to: email,
        replyTo: smtp.ownerEmail,
        subject: clientSubject,
        html: buildClientEmailHtml(siteOrigin, receiptUrl, calendarUrl, normalized),
      }),
    ]);

    const ownerSent = ownerResult.status === 'fulfilled';
    const clientSent = clientResult.status === 'fulfilled';

    return new Response(JSON.stringify({ sent: ownerSent || clientSent, ownerSent, clientSent }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ sent: false, error: 'server_error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
