export interface LowTrackApi {
  getClickId?: () => string;
  getUtms?: () => Record<string, string>;
  getFbp?: () => string;
  getFbc?: () => string;
  trackIC?: () => void;
  getPixelIds?: () => string[];
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    LowTrack?: LowTrackApi;
  }
}

const TRACKING_STORAGE_KEY = 'eletricista_pro_tracking_params';
const REDIRECT_DELAY_MS = 300;

let isRedirecting = false;

if (typeof window !== 'undefined') {
  window.addEventListener('pageshow', () => {
    isRedirecting = false;
  });
}

function readStoredParams(): Record<string, string> {
  try {
    const raw = window.sessionStorage.getItem(TRACKING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, string> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'string' && val.trim() !== '') {
        result[key] = val;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeStoredParams(params: Record<string, string>): void {
  try {
    if (Object.keys(params).length > 0) {
      window.sessionStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(params));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function readUrlParams(): Record<string, string> {
  if (typeof window === 'undefined' || !window.location.search) {
    return {};
  }
  const searchParams = new URLSearchParams(window.location.search);
  const params: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    const trimmed = value.trim();
    if (
      trimmed &&
      trimmed.toLowerCase() !== 'null' &&
      trimmed.toLowerCase() !== 'undefined'
    ) {
      params[key] = trimmed;
    }
  });
  return params;
}

/**
 * Captures all URL query parameters (UTMs, fbclid, src, sck, etc.) on page load
 * and persists them in sessionStorage. If the current URL has no params, preserves
 * previously saved params from sessionStorage.
 */
export function captureTrackingParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};

  const stored = readStoredParams();
  const fromUrl = readUrlParams();

  if (Object.keys(fromUrl).length > 0) {
    const merged = { ...stored, ...fromUrl };
    writeStoredParams(merged);
    return merged;
  }

  return stored;
}

/**
 * Builds the final Lowify checkout URL keeping product_id and appending
 * all captured URL/sessionStorage tracking parameters without duplicates.
 */
export function buildCheckoutUrl(baseUrl: string): string {
  const params = captureTrackingParams();

  try {
    const url = new URL(baseUrl);
    for (const [key, value] of Object.entries(params)) {
      if (key === 'product_id' || !value) continue;
      if (!url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Fires Meta InitiateCheckout + LowTrack trackIC once per click, waits ~300ms
 * so tracking requests flush cleanly, and redirects to the parameterized URL.
 */
export function redirectToCheckout(baseUrl: string, value: number): void {
  if (typeof window === 'undefined' || isRedirecting) return;
  isRedirecting = true;

  const finalUrl = buildCheckoutUrl(baseUrl);

  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        value: Number(value.toFixed(2)),
        currency: 'BRL',
      });
    }
  } catch {
    // Do not block checkout navigation
  }

  try {
    window.LowTrack?.trackIC?.();
  } catch {
    // Do not block checkout navigation
  }

  window.setTimeout(() => {
    window.location.assign(finalUrl);
    // Safety reset in case navigation is aborted by the browser/user
    window.setTimeout(() => {
      isRedirecting = false;
    }, 2500);
  }, REDIRECT_DELAY_MS);
}
