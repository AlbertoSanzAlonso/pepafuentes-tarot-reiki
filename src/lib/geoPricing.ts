export interface CurrencyConfig {
  code: string;
  symbol?: string;
  /** Approximate fallback rate relative to 1 EUR (used if live API is unavailable) */
  fallbackRate: number;
  /** Rounding step for clean "aprox." display */
  roundStep: number;
}

export interface CountryPricingInfo {
  countryCode: string;
  countryName: string;
  isSpain: boolean;
  isInternational: boolean;
  currency: CurrencyConfig | null;
  timeZone: string;
  taxNotice?: string;
}

export const CURRENCIES: Record<string, CurrencyConfig> = {
  ARS: { code: 'ARS', fallbackRate: 1766.67, roundStep: 100 },
  MXN: { code: 'MXN', fallbackRate: 21.33, roundStep: 10 },
  COP: { code: 'COP', fallbackRate: 3766.67, roundStep: 100 },
  PEN: { code: 'PEN', fallbackRate: 3.73, roundStep: 1 },
  CLP: { code: 'CLP', fallbackRate: 1103.33, roundStep: 100 },
  UYU: { code: 'UYU', fallbackRate: 44.67, roundStep: 10 },
  USD: { code: 'USD', fallbackRate: 1.07, roundStep: 1 },
};

export const COUNTRY_MAP: Record<string, { name: string; currencyCode?: string; timeZone: string; taxNotice?: string }> = {
  ES: { name: 'España', timeZone: 'Europe/Madrid' },
  AR: {
    name: 'Argentina',
    currencyCode: 'ARS',
    timeZone: 'America/Argentina/Buenos_Aires',
    taxNotice:
      'En Argentina, pagar con tarjeta una compra del extranjero lleva impuestos, así que el importe final en pesos puede ser mayor que el equivalente mostrado.',
  },
  MX: { name: 'México', currencyCode: 'MXN', timeZone: 'America/Mexico_City' },
  CO: { name: 'Colombia', currencyCode: 'COP', timeZone: 'America/Bogota' },
  PE: { name: 'Perú', currencyCode: 'PEN', timeZone: 'America/Lima' },
  CL: { name: 'Chile', currencyCode: 'CLP', timeZone: 'America/Santiago' },
  UY: { name: 'Uruguay', currencyCode: 'UYU', timeZone: 'America/Montevideo' },
  US: { name: 'Estados Unidos', currencyCode: 'USD', timeZone: 'America/New_York' },
  // Other Spanish-speaking countries default to USD approximate equivalent
  EC: { name: 'Ecuador', currencyCode: 'USD', timeZone: 'America/Guayaquil' },
  BO: { name: 'Bolivia', currencyCode: 'USD', timeZone: 'America/La_Paz' },
  PY: { name: 'Paraguay', currencyCode: 'USD', timeZone: 'America/Asuncion' },
  VE: { name: 'Venezuela', currencyCode: 'USD', timeZone: 'America/Caracas' },
  CR: { name: 'Costa Rica', currencyCode: 'USD', timeZone: 'America/Costa_Rica' },
  PA: { name: 'Panamá', currencyCode: 'USD', timeZone: 'America/Panama' },
  DO: { name: 'República Dominicana', currencyCode: 'USD', timeZone: 'America/Santo_Domingo' },
  GT: { name: 'Guatemala', currencyCode: 'USD', timeZone: 'America/Guatemala' },
  HN: { name: 'Honduras', currencyCode: 'USD', timeZone: 'America/Tegucigalpa' },
  SV: { name: 'El Salvador', currencyCode: 'USD', timeZone: 'America/El_Salvador' },
  NI: { name: 'Nicaragua', currencyCode: 'USD', timeZone: 'America/Managua' },
  PR: { name: 'Puerto Rico', currencyCode: 'USD', timeZone: 'America/Puerto_Rico' },
};

export const SELECTABLE_COUNTRIES = [
  { code: 'ES', label: 'España (EUR)' },
  { code: 'AR', label: 'Argentina (ARS)' },
  { code: 'MX', label: 'México (MXN)' },
  { code: 'CO', label: 'Colombia (COP)' },
  { code: 'PE', label: 'Perú (PEN)' },
  { code: 'CL', label: 'Chile (CLP)' },
  { code: 'UY', label: 'Uruguay (UYU)' },
  { code: 'US', label: 'Estados Unidos (USD)' },
];

export function resolveCountryPricing(rawCountryCode?: string | null): CountryPricingInfo {
  const normalized = (rawCountryCode || 'ES').trim().toUpperCase();
  const isSpain = normalized === 'ES';
  const entry = COUNTRY_MAP[normalized];

  if (isSpain) {
    return {
      countryCode: 'ES',
      countryName: 'España',
      isSpain: true,
      isInternational: false,
      currency: null,
      timeZone: 'Europe/Madrid',
    };
  }

  const currencyCode = entry?.currencyCode || 'USD';
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;

  return {
    countryCode: normalized,
    countryName: entry?.name || 'Internacional',
    isSpain: false,
    isInternational: true,
    currency,
    timeZone: entry?.timeZone || 'America/Bogota',
    taxNotice: entry?.taxNotice,
  };
}

/**
 * Returns the effective EUR price for a service given the country and modality.
 * International special pricing (30 EUR / 20 EUR) applies to Tarot online.
 */
export function getEffectivePriceEur(
  serviceId: string,
  basePrice: number,
  isInternational: boolean,
  modality: 'online' | 'presencial' = 'online'
): number {
  if (!isInternational || modality !== 'online') {
    return basePrice;
  }
  if (serviceId === 'tarot-60') return 30;
  if (serviceId === 'tarot-30') return 20;
  return basePrice;
}

/**
 * Formats a rounded local currency amount (e.g. "53.000 ARS").
 */
export function formatLocalAmount(
  eurAmount: number,
  currency: CurrencyConfig,
  liveRate?: number
): string {
  const rate = liveRate && liveRate > 0 ? liveRate : currency.fallbackRate;
  const raw = eurAmount * rate;
  const rounded = Math.round(raw / currency.roundStep) * currency.roundStep;
  const formattedNumber = new Intl.NumberFormat('es-ES', {
    maximumFractionDigits: 0,
  }).format(rounded);
  return `${formattedNumber} ${currency.code}`;
}

/**
 * Formats an approximate local currency equivalent (e.g. "aprox. 53.000 ARS").
 */
export function formatApproxLocalCurrency(
  eurAmount: number,
  currency: CurrencyConfig,
  liveRate?: number
): string {
  return `aprox. ${formatLocalAmount(eurAmount, currency, liveRate)}`;
}

export interface LocalScheduleInfo {
  weekdays: string;
  saturday: string;
  spainWeekdays: string;
  spainSaturday: string;
  timeZone: string;
}

function getTimeZoneOffsetMinutes(timeZone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const hour = get('hour') === 24 ? 0 : get('hour');
  const wallUtc = Date.UTC(get('year'), get('month') - 1, get('day'), hour, get('minute'));
  return Math.round((wallUtc - date.getTime()) / 60000);
}

function formatMinutesAsTime(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${h}:${String(m).padStart(2, '0')}`;
}

/**
 * Translates Pepa's Europe/Madrid business hours into the visitor's target IANA timezone,
 * automatically accounting for current daylight saving time differences.
 */
export function getLocalScheduleForTimeZone(
  targetTimeZone: string,
  now: Date = new Date()
): LocalScheduleInfo {
  const spainWeekdays = '9:00 – 14:00 y 17:00 – 21:00';
  const spainSaturday = '10:00 – 14:00';

  let diffMinutes = 0;
  try {
    const madridOffset = getTimeZoneOffsetMinutes('Europe/Madrid', now);
    const targetOffset = getTimeZoneOffsetMinutes(targetTimeZone, now);
    diffMinutes = targetOffset - madridOffset;
  } catch {
    return {
      weekdays: spainWeekdays,
      saturday: spainSaturday,
      spainWeekdays,
      spainSaturday,
      timeZone: 'Europe/Madrid',
    };
  }

  const fmtRange = (startMin: number, endMin: number) =>
    `${formatMinutesAsTime(startMin + diffMinutes)} – ${formatMinutesAsTime(endMin + diffMinutes)}`;

  return {
    weekdays: `${fmtRange(9 * 60, 14 * 60)} y ${fmtRange(17 * 60, 21 * 60)}`,
    saturday: fmtRange(10 * 60, 14 * 60),
    spainWeekdays,
    spainSaturday,
    timeZone: targetTimeZone,
  };
}
