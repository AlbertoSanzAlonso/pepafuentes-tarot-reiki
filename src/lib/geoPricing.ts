export interface CurrencyConfig {
  code: string;
  symbol?: string;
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
  ARS: { code: 'ARS', roundStep: 100 },
  MXN: { code: 'MXN', roundStep: 10 },
  COP: { code: 'COP', roundStep: 100 },
  PEN: { code: 'PEN', roundStep: 1 },
  CLP: { code: 'CLP', roundStep: 100 },
  UYU: { code: 'UYU', roundStep: 10 },
  USD: { code: 'USD', roundStep: 1 },
};

export const INTERNATIONAL_TAX_NOTICE =
  'Los pagos internacionales con tarjeta pueden incluir impuestos o comisiones; el importe final puede ser mayor.';

export const COUNTRY_MAP: Record<string, { name: string; currencyCode?: string; timeZone: string; taxNotice?: string }> = {
  ES: { name: 'España', timeZone: 'Europe/Madrid' },
  AR: { name: 'Argentina', currencyCode: 'ARS', timeZone: 'America/Argentina/Buenos_Aires' },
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
    taxNotice: entry?.taxNotice || INTERNATIONAL_TAX_NOTICE,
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
  liveRate: number
): string {
  const raw = eurAmount * liveRate;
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
  liveRate: number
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

export interface PhonePrefixOption {
  code: string;
  name: string;
  prefix: string;
  flag: string;
}

export const PHONE_PREFIXES: PhonePrefixOption[] = [
  { code: 'ES', name: 'España', prefix: '+34', flag: '🇪🇸' },
  { code: 'AR', name: 'Argentina', prefix: '+54', flag: '🇦🇷' },
  { code: 'MX', name: 'México', prefix: '+52', flag: '🇲🇽' },
  { code: 'CO', name: 'Colombia', prefix: '+57', flag: '🇨🇴' },
  { code: 'PE', name: 'Perú', prefix: '+51', flag: '🇵🇪' },
  { code: 'CL', name: 'Chile', prefix: '+56', flag: '🇨🇱' },
  { code: 'UY', name: 'Uruguay', prefix: '+598', flag: '🇺🇾' },
  { code: 'US', name: 'Estados Unidos', prefix: '+1', flag: '🇺🇸' },
  { code: 'EC', name: 'Ecuador', prefix: '+593', flag: '🇪🇨' },
  { code: 'BO', name: 'Bolivia', prefix: '+591', flag: '🇧🇴' },
  { code: 'PY', name: 'Paraguay', prefix: '+595', flag: '🇵🇾' },
  { code: 'VE', name: 'Venezuela', prefix: '+58', flag: '🇻🇪' },
  { code: 'CR', name: 'Costa Rica', prefix: '+506', flag: '🇨🇷' },
  { code: 'PA', name: 'Panamá', prefix: '+507', flag: '🇵🇦' },
  { code: 'DO', name: 'República Dominicana', prefix: '+1', flag: '🇩🇴' },
  { code: 'GT', name: 'Guatemala', prefix: '+502', flag: '🇬🇹' },
  { code: 'HN', name: 'Honduras', prefix: '+504', flag: '🇭🇳' },
  { code: 'SV', name: 'El Salvador', prefix: '+503', flag: '🇸🇻' },
  { code: 'NI', name: 'Nicaragua', prefix: '+505', flag: '🇳🇮' },
  { code: 'PR', name: 'Puerto Rico', prefix: '+1', flag: '🇵🇷' },
  { code: 'CU', name: 'Cuba', prefix: '+53', flag: '🇨🇺' },
  { code: 'PT', name: 'Portugal', prefix: '+351', flag: '🇵🇹' },
  { code: 'FR', name: 'Francia', prefix: '+33', flag: '🇫🇷' },
  { code: 'GB', name: 'Reino Unido', prefix: '+44', flag: '🇬🇧' },
  { code: 'DE', name: 'Alemania', prefix: '+49', flag: '🇩🇪' },
  { code: 'IT', name: 'Italia', prefix: '+39', flag: '🇮🇹' },
  { code: 'CH', name: 'Suiza', prefix: '+41', flag: '🇨🇭' },
  { code: 'BE', name: 'Bélgica', prefix: '+32', flag: '🇧🇪' },
  { code: 'NL', name: 'Países Bajos', prefix: '+31', flag: '🇳🇱' },
  { code: 'IE', name: 'Irlanda', prefix: '+353', flag: '🇮🇪' },
  { code: 'AT', name: 'Austria', prefix: '+43', flag: '🇦🇹' },
  { code: 'SE', name: 'Suecia', prefix: '+46', flag: '🇸🇪' },
  { code: 'NO', name: 'Noruega', prefix: '+47', flag: '🇳🇴' },
  { code: 'DK', name: 'Dinamarca', prefix: '+45', flag: '🇩🇰' },
  { code: 'PL', name: 'Polonia', prefix: '+48', flag: '🇵🇱' },
  { code: 'RO', name: 'Rumanía', prefix: '+40', flag: '🇷🇴' },
  { code: 'BR', name: 'Brasil', prefix: '+55', flag: '🇧🇷' },
  { code: 'CA', name: 'Canadá', prefix: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', prefix: '+61', flag: '🇦🇺' },
];

/**
 * Resolves the default country code for the phone prefix selector based on
 * the visitor's detected ISO country code, falling back to 'ES'.
 */
export function resolvePhonePrefixCountry(rawCountryCode?: string | null): string {
  const normalized = (rawCountryCode || 'ES').trim().toUpperCase();
  const match = PHONE_PREFIXES.find((entry) => entry.code === normalized);
  return match ? match.code : 'ES';
}

