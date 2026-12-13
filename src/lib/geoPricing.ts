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

export const COUNTRY_MAP: Record<string, { name: string; currencyCode?: string; taxNotice?: string }> = {
  ES: { name: 'España' },
  AR: {
    name: 'Argentina',
    currencyCode: 'ARS',
    taxNotice:
      'En Argentina, pagar con tarjeta una compra del extranjero lleva impuestos, así que el importe final en pesos puede ser mayor que el equivalente mostrado.',
  },
  MX: { name: 'México', currencyCode: 'MXN' },
  CO: { name: 'Colombia', currencyCode: 'COP' },
  PE: { name: 'Perú', currencyCode: 'PEN' },
  CL: { name: 'Chile', currencyCode: 'CLP' },
  UY: { name: 'Uruguay', currencyCode: 'UYU' },
  US: { name: 'Estados Unidos', currencyCode: 'USD' },
  // Other Spanish-speaking countries default to USD approximate equivalent
  EC: { name: 'Ecuador', currencyCode: 'USD' },
  BO: { name: 'Bolivia', currencyCode: 'USD' },
  PY: { name: 'Paraguay', currencyCode: 'USD' },
  VE: { name: 'Venezuela', currencyCode: 'USD' },
  CR: { name: 'Costa Rica', currencyCode: 'USD' },
  PA: { name: 'Panamá', currencyCode: 'USD' },
  DO: { name: 'República Dominicana', currencyCode: 'USD' },
  GT: { name: 'Guatemala', currencyCode: 'USD' },
  HN: { name: 'Honduras', currencyCode: 'USD' },
  SV: { name: 'El Salvador', currencyCode: 'USD' },
  NI: { name: 'Nicaragua', currencyCode: 'USD' },
  PR: { name: 'Puerto Rico', currencyCode: 'USD' },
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
