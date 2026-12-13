import { CURRENCIES } from './geoPricing';

const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const EXCHANGE_API_URL = 'https://open.er-api.com/v6/latest/EUR';

interface CachedRates {
  rates: Record<string, number>;
  fetchedAt: number;
  isLive: boolean;
}

let cache: CachedRates | null = null;

function getFallbackRates(): Record<string, number> {
  const fallback: Record<string, number> = { EUR: 1 };
  for (const [code, cfg] of Object.entries(CURRENCIES)) {
    fallback[code] = cfg.fallbackRate;
  }
  return fallback;
}

/**
 * Fetches live EUR exchange rates with 12h in-memory cache and safe fallback
 * to the approximate reference rates if the external API is unreachable.
 */
export async function getExchangeRates(): Promise<{
  rates: Record<string, number>;
  isLive: boolean;
  updatedAt: string;
}> {
  const now = Date.now();
  if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
    return {
      rates: cache.rates,
      isLive: cache.isLive,
      updatedAt: new Date(cache.fetchedAt).toISOString(),
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(EXCHANGE_API_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { result?: string; rates?: Record<string, number> };

    if (data?.result === 'success' && data.rates) {
      const merged = { ...getFallbackRates(), ...data.rates, EUR: 1 };
      cache = { rates: merged, fetchedAt: now, isLive: true };
      return {
        rates: merged,
        isLive: true,
        updatedAt: new Date(now).toISOString(),
      };
    }
    throw new Error('Unexpected API payload');
  } catch {
    const fallback = cache?.rates || getFallbackRates();
    const isLive = cache?.isLive || false;
    return {
      rates: fallback,
      isLive,
      updatedAt: new Date(cache?.fetchedAt || now).toISOString(),
    };
  } finally {
    clearTimeout(timeout);
  }
}
