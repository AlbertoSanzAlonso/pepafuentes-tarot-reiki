import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const prerender = false;

interface NotifyBookingBody {
  ref?: string;
  name?: string;
  email?: string;
  phone?: string;
  birthdate?: string;
  serviceName?: string;
  modality?: string;
  price?: number;
  paymentLabel?: string;
  paymentStatusNote?: string;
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

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatPhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 9 && /^[6789]/.test(digits)) {
    return `34${digits}`;
  }
  return digits;
}

function getModalityLabel(modality?: string): string {
  if (modality === 'online') return 'Online (Zoom / Videollamada)';
  if (modality === 'presencial') return 'Presencial (Alhaurín de la Torre)';
  return modality || 'Por definir';
}

function buildReceiptUrl(siteOrigin: string, data: NormalizedBooking): string {
  const params = new URLSearchParams({
    ref: data.ref,
    name: data.name,
    email: data.email,
    phone: data.phone,
    service: data.serviceName,
    modality: data.modality || '',
    price: typeof data.price === 'number' ? String(data.price) : '',
    payment: data.paymentLabel || '',
    status: data.paymentStatusNote || 'Reserva registrada',
    print: '1',
  });
  if (data.birthdate) {
    params.set('birthdate', data.birthdate);
  }
  if (data.isWorkshop) {
    params.set('isWorkshop', '1');
    if (data.workshopTitle) params.set('workshopTitle', data.workshopTitle);
    if (data.workshopDate) params.set('workshopDate', data.workshopDate);
    if (data.workshopHour) params.set('workshopHour', data.workshopHour);
    if (data.workshopDateISO) params.set('workshopDateISO', data.workshopDateISO);
  }
  return `${siteOrigin}/comprobante?${params.toString()}`;
}

function buildCalendarUrl(siteOrigin: string, data: NormalizedBooking): string {
  if (!data.isWorkshop) return '';
  const params = new URLSearchParams({
    title: `${data.workshopTitle || data.serviceName} · Pepa Fuentes`,
    dateISO: data.workshopDateISO || '',
    time: data.workshopHour || '',
    ref: data.ref,
  });
  return `${siteOrigin}/api/calendar?${params.toString()}`;
}

function buildEmailHeader(siteOrigin: string, eyebrow: string, title: string): string {
  const watermarkUrl = `${siteOrigin}/images/watermarks/geometria-sagrada-640w.webp`;
  const logoUrl = `${siteOrigin}/images/logo-pepa-fuentes-192w.webp`;

  return `
    <div style="background-color:#284231; background-image:linear-gradient(135deg, rgba(40,66,49,0.91), rgba(26,45,33,0.96)), url('${watermarkUrl}'); background-size:cover; background-position:center; color:#FBF5E8; padding:30px 28px 26px; text-align:center; border-bottom:3px solid #D4AF37;">
      <img src="${logoUrl}" alt="Pepa Fuentes" width="80" height="80" style="display:block; margin:0 auto 14px; width:80px; height:80px; border-radius:999px; border:2px solid rgba(212,175,55,0.55); background:rgba(251,245,232,0.08); padding:4px;" />
      <p style="margin:0; font-size:11px; letter-spacing:2.4px; text-transform:uppercase; color:#D4AF37; font-family:Arial,sans-serif; font-weight:700;">
        ${escapeHtml(eyebrow)}
      </p>
      <h1 style="margin:8px 0 0; font-size:25px; font-weight:600; font-family:Georgia,serif; color:#FBF5E8; line-height:1.25;">
        ${escapeHtml(title)}
      </h1>
      <p style="margin:10px 0 0; font-size:12px; color:#D4AF37; letter-spacing:4px;">✦</p>
    </div>
  `;
}

function buildActionButtons(
  primaryUrl: string,
  primaryLabel: string,
  receiptUrl: string,
  calendarUrl?: string,
): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px auto 18px; width:100%;">
      <tr>
        <td align="center" style="padding:4px 6px;">
          <a href="${primaryUrl}" style="display:inline-block; background:#284231; color:#FBF5E8; text-decoration:none; font-family:Arial,sans-serif; font-size:13px; font-weight:700; padding:12px 22px; border-radius:999px; border:1px solid #284231; margin:4px;">
            ${escapeHtml(primaryLabel)}
          </a>
          <a href="${receiptUrl}" style="display:inline-block; background:#C47447; color:#FBF5E8; text-decoration:none; font-family:Arial,sans-serif; font-size:13px; font-weight:700; padding:12px 22px; border-radius:999px; border:1px solid #C47447; margin:4px;">
            Descargar comprobante PDF
          </a>
          ${
            calendarUrl
              ? `<a href="${calendarUrl}" style="display:inline-block; background:#FBF5E8; color:#284231; text-decoration:none; font-family:Arial,sans-serif; font-size:13px; font-weight:700; padding:12px 22px; border-radius:999px; border:1px solid #D4AF37; margin:4px;">
                  Añadir al calendario
                </a>`
              : ''
          }
        </td>
      </tr>
    </table>
  `;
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
  data: NormalizedBooking,
): string {
  const modalityLabel = getModalityLabel(data.modality);
  const priceText = typeof data.price === 'number' ? `${data.price} €` : 'Consultar';
  const waDigits = formatPhoneDigits(data.phone);
  const waClientUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        data.isWorkshop
          ? `Hola ${data.name}, soy Pepa Fuentes. He recibido tu inscripción (${data.ref}) al ${data.workshopTitle || data.serviceName} del ${data.workshopDate || ''}. ¡Te esperamos!`
          : `Hola ${data.name}, soy Pepa Fuentes. He recibido tu reserva (${data.ref}) de ${data.serviceName}. ¿Qué día y hora te vendría mejor para la sesión?`,
      )}`
    : `https://wa.me/34663885683`;

  const eyebrow = data.isWorkshop ? 'Nueva inscripción a taller' : 'Nueva reserva · Pendiente de cita';
  const headerTitle = data.isWorkshop ? data.workshopTitle || data.serviceName : data.serviceName;
  const statusBanner = data.isWorkshop
    ? `<strong>Estado:</strong> Plaza reservada para el taller (${escapeHtml(data.workshopDate || '')}${data.workshopHour ? ` · ${escapeHtml(data.workshopHour)}` : ''}).`
    : `<strong>Estado:</strong> Pendiente de contactar con el cliente para fijar día y hora.`;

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
          ${buildActionButtons(waClientUrl, `WhatsApp con ${data.name}`, receiptUrl, calendarUrl)}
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
      ? `Hola Pepa, acabo de reservar plaza en ${data.workshopTitle || data.serviceName} (${data.workshopDate || ''}) con referencia ${data.ref}.`
      : `Hola Pepa, acabo de realizar una reserva en la web (Ref: ${data.ref}) para ${data.serviceName}. Quedo pendiente para concretar día y hora.`,
  )}`;

  const introText = data.isWorkshop
    ? `Hemos recibido correctamente tu inscripción al taller <strong>${escapeHtml(data.workshopTitle || data.serviceName)}</strong>. Aquí tienes el resumen con la fecha, hora y el enlace para guardarlo en tu calendario.`
    : `Hemos recibido correctamente tu solicitud de reserva. Tu cita queda <strong>pendiente de concretar día y hora por WhatsApp</strong> con Pepa.`;

  return `
    <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
        ${buildEmailHeader(siteOrigin, 'Pepa Fuentes · Tarot & Reiki', data.isWorkshop ? 'Inscripción a taller confirmada' : 'Comprobante de tu reserva')}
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
              <tr><td style="padding:6px 0; color:#66756b;">Estado</td><td style="padding:6px 0; font-weight:600;">${data.isWorkshop ? 'Plaza reservada' : 'Pendiente de fijar día y hora'}</td></tr>
            </table>
          </div>
          ${buildActionButtons(waPepaUrl, 'Escribir por WhatsApp', receiptUrl, calendarUrl)}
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

    const smtpHost = import.meta.env.SMTP_HOST || process.env.SMTP_HOST || 'smtp.dondominio.com';
    const smtpPort = Number(import.meta.env.SMTP_PORT || process.env.SMTP_PORT || 465);
    const smtpUser =
      import.meta.env.SMTP_USER || process.env.SMTP_USER || 'reservas@pepafuentestarotyreiki.com';
    const smtpPass = import.meta.env.SMTP_PASS || process.env.SMTP_PASS;

    if (!smtpPass) {
      return new Response(JSON.stringify({ sent: false, reason: 'missing_smtp_pass' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const ownerEmail =
      import.meta.env.BOOKING_OWNER_EMAIL || process.env.BOOKING_OWNER_EMAIL || 'pepa.tarotyreiki@gmail.com';
    const fromEmail =
      import.meta.env.BOOKING_FROM_EMAIL ||
      process.env.BOOKING_FROM_EMAIL ||
      `Pepa Fuentes <${smtpUser}>`;

    const forwardedHost =
      request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
      request.headers.get('host')?.trim() ||
      '';
    const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https';
    const headerOrigin =
      forwardedHost && !/localhost|127\.0\.0\.1/i.test(forwardedHost)
        ? `${forwardedProto}://${forwardedHost}`
        : '';

    const requestOrigin = new URL(request.url).origin;
    const validRequestOrigin = !/localhost|127\.0\.0\.1/i.test(requestOrigin) ? requestOrigin : '';

    const envSiteUrl = import.meta.env.PUBLIC_SITE_URL || process.env.PUBLIC_SITE_URL || '';
    const validEnvSiteUrl =
      envSiteUrl && !/localhost|127\.0\.0\.1/i.test(envSiteUrl) ? envSiteUrl : '';

    const siteOrigin = (
      validEnvSiteUrl ||
      headerOrigin ||
      validRequestOrigin ||
      'https://pepafuentes-tarot-reiki.vercel.app'
    ).replace(/\/$/, '');

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const normalized: NormalizedBooking = { ...body, ref, name, email, phone, serviceName };
    const receiptUrl = buildReceiptUrl(siteOrigin, normalized);
    const calendarUrl = buildCalendarUrl(siteOrigin, normalized);

    const subjectLabel = normalized.isWorkshop
      ? normalized.workshopTitle || serviceName
      : serviceName;

    const [ownerResult, clientResult] = await Promise.allSettled([
      transporter.sendMail({
        from: fromEmail,
        to: ownerEmail,
        replyTo: email,
        subject: normalized.isWorkshop
          ? `[Taller] ${subjectLabel} · ${name} (${ref})`
          : `[Pendiente de cita] ${subjectLabel} · ${name} (${ref})`,
        html: buildOwnerEmailHtml(siteOrigin, receiptUrl, calendarUrl, normalized),
      }),
      transporter.sendMail({
        from: fromEmail,
        to: email,
        replyTo: ownerEmail,
        subject: `Comprobante de tu reserva · ${subjectLabel} (${ref})`,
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
