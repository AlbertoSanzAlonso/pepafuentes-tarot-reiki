import type { APIRoute } from 'astro';
import { WORKSHOPS_2027, WORKSHOP_VENUE } from '../../data/catalog';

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

export const GET: APIRoute = async ({ url, request }) => {
  const rawW = (url.searchParams.get('w') || '').replace(/^taller-/, '').trim();
  const workshop = rawW ? WORKSHOPS_2027.find((w) => w.id === rawW) : undefined;

  const title = workshop
    ? `Taller ${workshop.title} · ${workshop.arcana} · Pepa Fuentes`
    : url.searchParams.get('title')?.trim() || 'Taller · Pepa Fuentes';
  const dateISO = workshop?.dateISO || url.searchParams.get('dateISO')?.trim() || '';
  const timeText = workshop?.timeDisplay || url.searchParams.get('time')?.trim() || '';
  const ref = url.searchParams.get('ref')?.trim() || '';
  const location =
    url.searchParams.get('location')?.trim() ||
    `${WORKSHOP_VENUE.name}, ${WORKSHOP_VENUE.address}`;

  const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(dateISO) ? dateISO.replaceAll('-', '') : '';
  const timeMatch = timeText.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);

  const descriptionParts = [
    `${title}.`,
    timeText ? `Horario: ${timeText}` : '',
    ref ? `Referencia de reserva: ${ref}` : '',
    'Contacto: +34 663 885 683 · pepa.tarotyreiki@gmail.com',
  ].filter(Boolean);
  const description = descriptionParts.join('\n');

  const ua = request.headers.get('user-agent') || '';
  const isApple = /iPhone|iPad|iPod|Macintosh/i.test(ua) && !/Android/i.test(ua);

  // On Android / non-Apple devices, redirect directly to Google Calendar app/web (no file download)
  if (!isApple) {
    let gcalDates = '';
    if (cleanDate && timeMatch) {
      const pad = (s: string) => s.padStart(2, '0');
      gcalDates = `${cleanDate}T${pad(timeMatch[1])}${pad(timeMatch[2])}00/${cleanDate}T${pad(
        timeMatch[3],
      )}${pad(timeMatch[4])}00`;
    } else if (cleanDate) {
      gcalDates = `${cleanDate}/${addOneDay(dateISO)}`;
    }

    const gcalParams = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      location,
      details: description,
      ctz: 'Europe/Madrid',
    });
    if (gcalDates) gcalParams.set('dates', gcalDates);

    return Response.redirect(
      `https://calendar.google.com/calendar/render?${gcalParams.toString()}`,
      302,
    );
  }

  // On iOS / macOS, serve inline .ics so Apple Calendar opens natively without saving a file
  let dtStartLine = '';
  let dtEndLine = '';

  if (cleanDate && timeMatch) {
    const pad = (s: string) => s.padStart(2, '0');
    dtStartLine = `DTSTART;TZID=Europe/Madrid:${cleanDate}T${pad(timeMatch[1])}${pad(timeMatch[2])}00`;
    dtEndLine = `DTEND;TZID=Europe/Madrid:${cleanDate}T${pad(timeMatch[3])}${pad(timeMatch[4])}00`;
  } else if (cleanDate) {
    dtStartLine = `DTSTART;VALUE=DATE:${cleanDate}`;
    dtEndLine = `DTEND;VALUE=DATE:${addOneDay(dateISO)}`;
  } else {
    const nowStamp = formatUtcStamp(new Date());
    dtStartLine = `DTSTART:${nowStamp}`;
    dtEndLine = `DTEND:${nowStamp}`;
  }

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
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const icsFilename = workshop ? 'taller-pepa-fuentes.ics' : 'cita-pepa-fuentes.ics';

  return new Response(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `inline; filename="${icsFilename}"`,
      'Cache-Control': 'no-store',
    },
  });
};
