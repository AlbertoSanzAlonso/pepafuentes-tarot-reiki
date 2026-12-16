import type { APIRoute } from 'astro';

export const prerender = false;

function escapeIcsText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll('\r\n', '\\n')
    .replaceAll('\n', '\\n');
}

function formatUtcStamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(
    date.getUTCHours(),
  )}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;
}

function addOneDay(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + 1));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}`;
}

export const GET: APIRoute = async ({ url }) => {
  const title = url.searchParams.get('title')?.trim() || 'Taller · Pepa Fuentes';
  const dateISO = url.searchParams.get('dateISO')?.trim() || '';
  const timeText = url.searchParams.get('time')?.trim() || '';
  const ref = url.searchParams.get('ref')?.trim() || '';
  const location =
    url.searchParams.get('location')?.trim() ||
    'Viveros de Empresas, Sala 9, C. Isaac Albéniz, 1, 29130 Alhaurín de la Torre, Málaga';

  const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(dateISO) ? dateISO.replaceAll('-', '') : '';
  const timeMatch = timeText.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);

  let dtStartLine = '';
  let dtEndLine = '';

  if (cleanDate && timeMatch) {
    const pad = (s: string) => s.padStart(2, '0');
    const startH = pad(timeMatch[1]);
    const startM = pad(timeMatch[2]);
    const endH = pad(timeMatch[3]);
    const endM = pad(timeMatch[4]);
    dtStartLine = `DTSTART;TZID=Europe/Madrid:${cleanDate}T${startH}${startM}00`;
    dtEndLine = `DTEND;TZID=Europe/Madrid:${cleanDate}T${endH}${endM}00`;
  } else if (cleanDate) {
    dtStartLine = `DTSTART;VALUE=DATE:${cleanDate}`;
    dtEndLine = `DTEND;VALUE=DATE:${addOneDay(dateISO)}`;
  } else {
    const nowStamp = formatUtcStamp(new Date());
    dtStartLine = `DTSTART:${nowStamp}`;
    dtEndLine = `DTEND:${nowStamp}`;
  }

  const descriptionParts = [
    `${title} con Pepa Fuentes.`,
    timeText ? `Horario: ${timeText}` : '',
    ref ? `Referencia de reserva: ${ref}` : '',
    'Contacto: +34 663 885 683 · pepa.tarotyreiki@gmail.com',
  ].filter(Boolean);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pepa Fuentes//Tarot y Reiki//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(ref || cleanDate || 'taller')}@pepafuentestarotyreiki.com`,
    `DTSTAMP:${formatUtcStamp(new Date())}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(title)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join('\n'))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const filename = `${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'taller'}.ics`;

  return new Response(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
};
