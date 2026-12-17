import type { APIRoute } from 'astro';
import { SERVICES } from '../../data/catalog';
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

interface ConfirmAppointmentBody {
  token?: string;
  sig?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  modality?: string;
  location?: string;
  meetingLink?: string;
  notes?: string;
}

function formatSpanishDate(dateISO: string): string {
  const [year, month, day] = dateISO.split('-').map(Number);
  const dt = new Date(Date.UTC(year, (month || 1) - 1, day || 1, 12, 0, 0));
  const formatted = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Madrid',
  }).format(dt);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function addMinutesToTime(timeHHMM: string, minutesToAdd: number): string {
  const [h, m] = timeHHMM.split(':').map(Number);
  const totalMinutes = ((h || 0) * 60 + (m || 0) + minutesToAdd) % (24 * 60);
  const endH = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const endM = String(totalMinutes % 60).padStart(2, '0');
  return `${endH}:${endM}`;
}

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as ConfirmAppointmentBody;
    const token = body.token?.trim() || '';
    const sig = body.sig?.trim() || '';
    const appointmentDate = body.appointmentDate?.trim() || '';
    const appointmentTime = body.appointmentTime?.trim() || '';

    if (!verifyBookingToken(token, sig)) {
      return new Response(JSON.stringify({ sent: false, error: 'invalid_token' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const decoded = decodeReceiptToken(token);
    if (!decoded || !decoded.email || !decoded.name) {
      return new Response(JSON.stringify({ sent: false, error: 'invalid_booking_data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate) || !/^\d{2}:\d{2}$/.test(appointmentTime)) {
      return new Response(JSON.stringify({ sent: false, error: 'invalid_datetime' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const smtp = createSmtpContext();
    if (!smtp) {
      return new Response(JSON.stringify({ sent: false, error: 'missing_smtp_pass' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const siteOrigin = resolveSiteOrigin(request);
    const matchedService = decoded.service
      ? SERVICES.find((s) => s.id === decoded.service)
      : undefined;
    const serviceName = matchedService?.name || decoded.service || 'Sesión Tarot / Reiki';
    const durationMinutes = matchedService?.durationMinutes || 60;

    const modality = body.modality?.trim() || decoded.modality || 'online';
    const modalityLabel = getModalityLabel(modality);
    const location = body.location?.trim() || '';
    const meetingLink = body.meetingLink?.trim() || '';
    const notes = body.notes?.trim() || '';

    const formattedDate = formatSpanishDate(appointmentDate);
    const endTime = addMinutesToTime(appointmentTime, durationMinutes);
    const timeRange = `${appointmentTime} – ${endTime}`;

    const calendarLocation =
      modality === 'presencial'
        ? location || 'Alhaurín de la Torre, Málaga'
        : meetingLink || 'Online (Zoom / Videollamada)';

    const calendarUrl = `${siteOrigin}/api/calendar?${new URLSearchParams({
      title: `${serviceName} · Pepa Fuentes`,
      dateISO: appointmentDate,
      time: timeRange,
      location: calendarLocation,
      ref: decoded.ref,
    }).toString()}`;

    const updatedReceiptToken = encodeReceiptToken({
      ...decoded,
      modality,
      status: 'Cita confirmada',
      date: `${formattedDate} · ${appointmentTime} h`,
    });
    const receiptUrl = `${siteOrigin}/comprobante?d=${updatedReceiptToken}`;

    const waPepaUrl = `https://wa.me/34663885683?text=${encodeURIComponent(
      `Hola Pepa, soy ${decoded.name} y te escribo sobre mi cita confirmada de ${serviceName} (${modalityLabel}) el ${formattedDate} a las ${appointmentTime} h.`,
    )}`;

    const detailRow =
      modality === 'presencial'
        ? `<tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Lugar</td><td style="padding:7px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(location || 'Alhaurín de la Torre (te confirmaremos la sala exacta)')}</td></tr>`
        : meetingLink
          ? `<tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Acceso online</td><td style="padding:7px 0; border-bottom:1px solid #efe4cf;">${
              isHttpUrl(meetingLink)
                ? `<a href="${escapeHtml(meetingLink)}" style="color:#C47447; font-weight:600;">${escapeHtml(meetingLink)}</a>`
                : escapeHtml(meetingLink)
            }</td></tr>`
          : `<tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Acceso online</td><td style="padding:7px 0; border-bottom:1px solid #efe4cf;">Te enviaremos el enlace de videollamada antes de la sesión</td></tr>`;

    const notesBlock = notes
      ? `<div style="margin-top:16px; padding:14px 16px; background:#FBF5E8; border-left:4px solid #D4AF37; border-radius:8px; font-size:13.5px; color:#284231;">
          <strong style="display:block; margin-bottom:4px;">Nota de Pepa:</strong>
          ${escapeHtml(notes).replaceAll('\n', '<br />')}
        </div>`
      : '';

    const html = `
      <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
        <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
          ${buildEmailHeader(siteOrigin, 'Pepa Fuentes · Tarot & Reiki', '¡Tu cita está confirmada!')}
          <div style="padding:26px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
            <p style="margin:0 0 12px;">Hola <strong>${escapeHtml(decoded.name)}</strong>,</p>
            <p style="margin:0 0 18px;">
              Tu sesión de <strong>${escapeHtml(serviceName)}</strong> ya tiene fecha y hora confirmadas. Aquí tienes todos los detalles de tu cita:
            </p>
            <div style="background:#FBF5E8; border:1px solid #eadec6; border-radius:14px; padding:16px 18px; margin-bottom:6px;">
              <table style="width:100%; border-collapse:collapse;">
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Referencia</td><td style="padding:7px 0; font-weight:700; color:#C47447; border-bottom:1px solid #efe4cf;">${escapeHtml(decoded.ref)}</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Servicio</td><td style="padding:7px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(serviceName)}</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Fecha</td><td style="padding:7px 0; font-weight:700; color:#284231; border-bottom:1px solid #efe4cf;">${escapeHtml(formattedDate)}</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Hora</td><td style="padding:7px 0; font-weight:700; color:#284231; border-bottom:1px solid #efe4cf;">${escapeHtml(timeRange)} h (hora peninsular)</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Modalidad</td><td style="padding:7px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(modalityLabel)}</td></tr>
                ${detailRow}
                <tr><td style="padding:7px 0; color:#66756b;">Estado</td><td style="padding:7px 0; font-weight:700; color:#284231;">Cita confirmada</td></tr>
              </table>
            </div>
            ${notesBlock}
            ${buildEmailActionButtons([
              { url: calendarUrl, label: 'Añadir al calendario', variant: 'primary' },
              { url: waPepaUrl, label: 'Escribir por WhatsApp', variant: 'secondary' },
              { url: receiptUrl, label: 'Comprobante', variant: 'outline' },
            ])}
            <p style="margin:0; font-size:12px; color:#66756b; border-top:1px solid #eee4d1; padding-top:14px;">
              Recuerda: cambio de día gratuito hasta 24 horas antes. Correo automático de notificaciones; para cualquier duda o cambio, escribe a <a href="mailto:pepa.tarotyreiki@gmail.com" style="color:#C47447; font-weight:600;">pepa.tarotyreiki@gmail.com</a> o por WhatsApp.
            </p>
          </div>
        </div>
      </div>
    `;

    const ownerCalendarUrl = `${siteOrigin}/api/calendar?${new URLSearchParams({
      title: `${serviceName} · ${decoded.name}`,
      dateISO: appointmentDate,
      time: timeRange,
      location: calendarLocation,
      ref: decoded.ref,
    }).toString()}`;

    const waDigits = decoded.phone ? formatPhoneDigits(decoded.phone) : '';
    const waClientUrl = waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
          `Hola, soy Pepa Fuentes. Te confirmo tu cita de ${serviceName} (${modalityLabel}) para el ${formattedDate} a las ${appointmentTime} h.`,
        )}`
      : 'https://wa.me/34663885683';

    const modifyUrl = `${siteOrigin}/fijar-cita?${new URLSearchParams({
      d: updatedReceiptToken,
      sig: signBookingToken(updatedReceiptToken),
      ad: appointmentDate,
      at: appointmentTime,
      edit: '1',
    }).toString()}`;

    const ownerHtml = `
      <div style="font-family: Georgia, serif; background:#F5ECD8; padding:28px 16px; color:#284231;">
        <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2d3b5; border-radius:20px; overflow:hidden; box-shadow:0 12px 30px rgba(40,66,49,0.08);">
          ${buildEmailHeader(siteOrigin, 'Cita confirmada · Agenda', `${serviceName} · ${decoded.name}`)}
          <div style="padding:26px 28px; font-family:Arial,sans-serif; font-size:14px; line-height:1.6;">
            <p style="margin:0 0 18px; padding:12px 16px; background:#FBF5E8; border-left:4px solid #284231; border-radius:8px;">
              <strong>Cita fijada y confirmada al cliente.</strong> Pulsa <strong>Añadir a mi calendario</strong> para guardarla en tu agenda o <strong>Modificar cita</strong> si necesitáis cambiarla.
            </p>
            <div style="background:#FBF5E8; border:1px solid #eadec6; border-radius:14px; padding:16px 18px; margin-bottom:16px;">
              <table style="width:100%; border-collapse:collapse;">
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Referencia</td><td style="padding:7px 0; font-weight:700; color:#C47447; border-bottom:1px solid #efe4cf;">${escapeHtml(decoded.ref)}</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Servicio</td><td style="padding:7px 0; font-weight:600; border-bottom:1px solid #efe4cf;">${escapeHtml(serviceName)}</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Fecha</td><td style="padding:7px 0; font-weight:700; color:#284231; border-bottom:1px solid #efe4cf;">${escapeHtml(formattedDate)}</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Hora</td><td style="padding:7px 0; font-weight:700; color:#284231; border-bottom:1px solid #efe4cf;">${escapeHtml(timeRange)} h</td></tr>
                <tr><td style="padding:7px 0; color:#66756b; border-bottom:1px solid #efe4cf;">Modalidad</td><td style="padding:7px 0; border-bottom:1px solid #efe4cf;">${escapeHtml(modalityLabel)}</td></tr>
                ${detailRow}
              </table>
            </div>
            <h2 style="margin:0 0 10px; font-size:15px; color:#284231; font-family:Georgia,serif;">Datos del cliente</h2>
            <table style="width:100%; border-collapse:collapse;">
              <tr><td style="padding:5px 0; color:#66756b;">Nombre</td><td style="padding:5px 0; font-weight:600;">${escapeHtml(decoded.name)}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Teléfono</td><td style="padding:5px 0; font-weight:600;">${escapeHtml(decoded.phone)}</td></tr>
              <tr><td style="padding:5px 0; color:#66756b;">Email</td><td style="padding:5px 0;"><a href="mailto:${escapeHtml(decoded.email)}" style="color:#C47447;">${escapeHtml(decoded.email)}</a></td></tr>
              ${decoded.birthdate ? `<tr><td style="padding:5px 0; color:#66756b;">Fecha nacimiento</td><td style="padding:5px 0;">${escapeHtml(decoded.birthdate)}</td></tr>` : ''}
            </table>
            ${notesBlock}
            ${buildEmailActionButtons([
              { url: ownerCalendarUrl, label: 'Añadir a mi calendario', variant: 'primary' },
              { url: modifyUrl, label: 'Modificar cita', variant: 'secondary' },
              { url: waClientUrl, label: `WhatsApp con ${decoded.name}`, variant: 'outline' },
              { url: receiptUrl, label: 'Comprobante', variant: 'outline' },
            ])}
          </div>
        </div>
      </div>
    `;

    const [clientResult, ownerResult] = await Promise.allSettled([
      smtp.transporter.sendMail({
        from: smtp.fromEmail,
        to: decoded.email,
        replyTo: smtp.ownerEmail,
        subject: `Cita confirmada · ${serviceName} · ${formattedDate} (${decoded.ref})`,
        html,
      }),
      smtp.transporter.sendMail({
        from: smtp.fromEmail,
        to: smtp.ownerEmail,
        replyTo: decoded.email,
        subject: `[Cita confirmada] ${serviceName} · ${decoded.name} (${formattedDate} · ${appointmentTime} h)`,
        html: ownerHtml,
      }),
    ]);

    const clientSent = clientResult.status === 'fulfilled';
    const ownerSent = ownerResult.status === 'fulfilled';

    if (!clientSent) {
      return new Response(JSON.stringify({ sent: false, error: 'client_email_failed', ownerSent }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        sent: true,
        clientSent,
        ownerSent,
        clientEmail: decoded.email,
        formattedDate,
        appointmentTime,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  } catch {
    return new Response(JSON.stringify({ sent: false, error: 'server_error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
