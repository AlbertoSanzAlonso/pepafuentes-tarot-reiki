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
}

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

function buildOwnerEmailHtml(data: Required<Pick<NotifyBookingBody, 'ref' | 'name' | 'email' | 'phone' | 'serviceName'>> & NotifyBookingBody): string {
  const modalityLabel =
    data.modality === 'online'
      ? 'Online (Zoom / Videollamada)'
      : data.modality === 'presencial'
        ? 'Presencial (Viveros de Empresas o Cuesta del Palmar)'
        : data.modality || 'Por definir';

  const priceText = typeof data.price === 'number' ? `${data.price} €` : 'Consultar';
  const waDigits = formatPhoneDigits(data.phone);
  const waClientUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hola ${data.name}, soy Pepa Fuentes. He recibido tu reserva (${data.ref}) de ${data.serviceName}. ¿Qué día y hora te vendría mejor para la sesión?`,
      )}`
    : '';

  return `
    <div style="font-family: Georgia, serif; background:#FBF5E8; padding:24px; color:#284231;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e5d8c0; border-radius:16px; overflow:hidden;">
        <div style="background:#284231; color:#FBF5E8; padding:24px 28px;">
          <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#D4AF37; font-family:Arial,sans-serif;">
            Nueva reserva · Pendiente de contactar
          </p>
          <h1 style="margin:8px 0 0; font-size:24px; font-weight:600;">${escapeHtml(data.serviceName)}</h1>
        </div>
        <div style="padding:24px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
          <p style="margin:0 0 16px; padding:12px 14px; background:#FBF5E8; border-left:4px solid #C47447; border-radius:6px;">
            <strong>Estado:</strong> Pendiente de acordar día y hora con el cliente.
          </p>
          <table style="width:100%; border-collapse:collapse; margin-bottom:20px;">
            <tr><td style="padding:6px 0; color:#66756b;">Referencia</td><td style="padding:6px 0; font-weight:700;">${escapeHtml(data.ref)}</td></tr>
            <tr><td style="padding:6px 0; color:#66756b;">Modalidad</td><td style="padding:6px 0;">${escapeHtml(modalityLabel)}</td></tr>
            <tr><td style="padding:6px 0; color:#66756b;">Importe</td><td style="padding:6px 0; font-weight:700;">${escapeHtml(priceText)}</td></tr>
            <tr><td style="padding:6px 0; color:#66756b;">Método de pago</td><td style="padding:6px 0;">${escapeHtml(data.paymentLabel || 'No especificado')}</td></tr>
            <tr><td style="padding:6px 0; color:#66756b;">Estado pago</td><td style="padding:6px 0;">${escapeHtml(data.paymentStatusNote || 'Reserva registrada')}</td></tr>
          </table>
          <h2 style="margin:0 0 10px; font-size:15px; color:#284231; border-top:1px solid #eee4d1; padding-top:16px;">Datos del cliente</h2>
          <table style="width:100%; border-collapse:collapse;">
            <tr><td style="padding:5px 0; color:#66756b;">Nombre</td><td style="padding:5px 0; font-weight:600;">${escapeHtml(data.name)}</td></tr>
            <tr><td style="padding:5px 0; color:#66756b;">Teléfono</td><td style="padding:5px 0;">${escapeHtml(data.phone)}</td></tr>
            <tr><td style="padding:5px 0; color:#66756b;">Email</td><td style="padding:5px 0;"><a href="mailto:${escapeHtml(data.email)}" style="color:#C47447;">${escapeHtml(data.email)}</a></td></tr>
            ${data.birthdate ? `<tr><td style="padding:5px 0; color:#66756b;">Fecha nacimiento</td><td style="padding:5px 0;">${escapeHtml(data.birthdate)}</td></tr>` : ''}
          </table>
          ${
            waClientUrl
              ? `<div style="margin-top:22px; text-align:center;">
                  <a href="${waClientUrl}" style="display:inline-block; background:#284231; color:#FBF5E8; text-decoration:none; font-weight:700; padding:12px 24px; border-radius:999px;">
                    Contactar por WhatsApp con ${escapeHtml(data.name)}
                  </a>
                </div>`
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function buildClientEmailHtml(data: Required<Pick<NotifyBookingBody, 'ref' | 'name' | 'email' | 'phone' | 'serviceName'>> & NotifyBookingBody): string {
  const modalityLabel =
    data.modality === 'online'
      ? 'Online (Zoom / Videollamada)'
      : data.modality === 'presencial'
        ? 'Presencial (Viveros de Empresas o Cuesta del Palmar)'
        : data.modality || 'Por definir';

  const priceText = typeof data.price === 'number' ? `${data.price} €` : 'Consultar';
  const waPepaUrl = `https://wa.me/34663885683?text=${encodeURIComponent(
    `Hola Pepa, acabo de realizar una reserva en la web (Ref: ${data.ref}) para ${data.serviceName}. Quedo pendiente para concretar día y hora.`,
  )}`;

  return `
    <div style="font-family: Georgia, serif; background:#FBF5E8; padding:24px; color:#284231;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e5d8c0; border-radius:16px; overflow:hidden;">
        <div style="background:#284231; color:#FBF5E8; padding:24px 28px; text-align:center;">
          <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#D4AF37; font-family:Arial,sans-serif;">
            Pepa Fuentes · Tarot &amp; Reiki
          </p>
          <h1 style="margin:8px 0 0; font-size:24px; font-weight:600;">Comprobante de tu reserva</h1>
        </div>
        <div style="padding:24px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
          <p style="margin:0 0 14px;">Hola <strong>${escapeHtml(data.name)}</strong>,</p>
          <p style="margin:0 0 16px;">
            Hemos recibido correctamente tu solicitud de reserva. Tu cita queda <strong>pendiente de concretar día y hora por WhatsApp</strong> con Pepa.
          </p>
          <div style="background:#FBF5E8; border:1px solid #e5d8c0; border-radius:12px; padding:16px 18px; margin-bottom:20px;">
            <table style="width:100%; border-collapse:collapse;">
              <tr><td style="padding:5px 0; color:#66756b;">Referencia</td><td style="padding:5px 0; font-weight:700; color:#C47447;">${escapeHtml(data.ref)}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Servicio</td><td style="padding:5px 0; font-weight:600;">${escapeHtml(data.serviceName)}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Modalidad</td><td style="padding:5px 0;">${escapeHtml(modalityLabel)}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Importe</td><td style="padding:5px 0; font-weight:700;">${escapeHtml(priceText)}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Método de pago</td><td style="padding:5px 0;">${escapeHtml(data.paymentLabel || 'No especificado')}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Estado</td><td style="padding:5px 0;">Pendiente de fijar día y hora</td></tr>
            </table>
          </div>
          <div style="text-align:center; margin-bottom:18px;">
            <a href="${waPepaUrl}" style="display:inline-block; background:#C47447; color:#FBF5E8; text-decoration:none; font-weight:700; padding:12px 24px; border-radius:999px;">
              Escribir a Pepa por WhatsApp
            </a>
          </div>
          <p style="margin:0; font-size:12px; color:#66756b; border-top:1px solid #eee4d1; padding-top:14px;">
            Recuerda: cambio de día gratuito hasta 24 horas antes. Si tienes cualquier duda puedes responder a este correo o escribir a <a href="mailto:pepa.tarotyreiki@gmail.com" style="color:#C47447;">pepa.tarotyreiki@gmail.com</a>.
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

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const normalized = { ...body, ref, name, email, phone, serviceName };

    const [ownerResult, clientResult] = await Promise.allSettled([
      transporter.sendMail({
        from: fromEmail,
        to: ownerEmail,
        replyTo: email,
        subject: `[Pendiente de cita] ${serviceName} · ${name} (${ref})`,
        html: buildOwnerEmailHtml(normalized),
      }),
      transporter.sendMail({
        from: fromEmail,
        to: email,
        replyTo: ownerEmail,
        subject: `Comprobante de tu reserva · ${serviceName} (${ref})`,
        html: buildClientEmailHtml(normalized),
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
