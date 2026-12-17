import nodemailer, { type Transporter } from 'nodemailer';

export interface EmailButton {
  url: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export interface SmtpContext {
  transporter: Transporter;
  ownerEmail: string;
  fromEmail: string;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatPhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 9 && /^[6789]/.test(digits)) {
    return `34${digits}`;
  }
  return digits;
}

export function getModalityLabel(modality?: string): string {
  if (modality === 'online') return 'Online (Zoom / Videollamada)';
  if (modality === 'presencial') return 'Presencial (Alhaurín de la Torre)';
  return modality || 'Por definir';
}

export function resolveSiteOrigin(request: Request): string {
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

  return (
    validEnvSiteUrl ||
    headerOrigin ||
    validRequestOrigin ||
    'https://www.pepafuentestarotyreiki.com'
  ).replace(/\/$/, '');
}

export function createSmtpContext(): SmtpContext | null {
  const smtpHost = import.meta.env.SMTP_HOST || process.env.SMTP_HOST || 'smtp.dondominio.com';
  const smtpPort = Number(import.meta.env.SMTP_PORT || process.env.SMTP_PORT || 465);
  const smtpUser =
    import.meta.env.SMTP_USER || process.env.SMTP_USER || 'reservas@pepafuentestarotyreiki.com';
  const smtpPass = import.meta.env.SMTP_PASS || process.env.SMTP_PASS;

  if (!smtpPass) {
    return null;
  }

  const ownerEmail =
    import.meta.env.BOOKING_OWNER_EMAIL ||
    process.env.BOOKING_OWNER_EMAIL ||
    'pepa.tarotyreiki@gmail.com';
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

  return { transporter, ownerEmail, fromEmail };
}

export function buildEmailHeader(siteOrigin: string, eyebrow: string, title: string): string {
  const logoUrl = `${siteOrigin}/images/logo-pepa-fuentes-email.png`;

  return `
    <div style="background-color:#284231; background-image:linear-gradient(160deg, #2e4d39 0%, #1d3225 100%); color:#FBF5E8; padding:32px 28px 26px; text-align:center; border-bottom:3px solid #D4AF37;">
      <img src="${logoUrl}" alt="Pepa Fuentes" width="82" height="82" style="display:block; margin:0 auto 14px; width:82px; height:82px; border-radius:999px; border:2px solid rgba(212,175,55,0.65); background:rgba(251,245,232,0.06); padding:4px;" />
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

export function buildEmailActionButtons(buttons: EmailButton[]): string {
  const buttonStyles: Record<NonNullable<EmailButton['variant']>, string> = {
    primary: 'background:#284231; color:#FBF5E8; border:1px solid #284231;',
    secondary: 'background:#C47447; color:#FBF5E8; border:1px solid #C47447;',
    outline: 'background:#FBF5E8; color:#284231; border:1px solid #D4AF37;',
  };

  const links = buttons
    .filter((btn) => Boolean(btn.url))
    .map((btn) => {
      const style = buttonStyles[btn.variant || 'primary'];
      return `<a href="${btn.url}" style="display:inline-block; ${style} text-decoration:none; font-family:Arial,sans-serif; font-size:13px; font-weight:700; padding:12px 22px; border-radius:999px; margin:4px;">
        ${escapeHtml(btn.label)}
      </a>`;
    })
    .join('\n');

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px auto 18px; width:100%;">
      <tr>
        <td align="center" style="padding:4px 6px;">
          ${links}
        </td>
      </tr>
    </table>
  `;
}
