/**
 * Universal Checkout Gateway Utility
 * Ensures 100% UTM preservation, ad tracking parameter forwarding, and pixel event triggering.
 */

export function getResolvedCheckoutUrl(configuredUrl?: string): string {
  if (configuredUrl && configuredUrl.trim() !== '' && !configuredUrl.includes('seu-link-aqui')) {
    return configuredUrl.trim();
  }

  // Check Environment Variables if configured
  try {
    // @ts-ignore
    const v1 = import.meta.env.VITE_CHECKOUT_URL;
    if (v1 && v1.trim() !== '' && !v1.includes('seu-link-aqui')) return v1.trim();
  } catch (e) {}

  return configuredUrl?.trim() || '#oferta';
}

/**
 * Merges incoming UTM tags and tracking IDs from current page URL into the checkout gateway URL
 * This is CRITICAL for ad conversion attribution (Facebook CAPI, Google Ads, TikTok, UTMify, etc.)
 */
export function buildCheckoutUrlWithUtms(rawCheckoutUrl?: string): string {
  const baseCheckout = getResolvedCheckoutUrl(rawCheckoutUrl);
  if (!baseCheckout || baseCheckout === '#oferta' || !baseCheckout.startsWith('http')) return '#oferta';
  if (typeof window === 'undefined') return baseCheckout;

  try {
    const currentParams = new URLSearchParams(window.location.search);
    if (!currentParams.toString()) {
      return baseCheckout;
    }

    const urlObj = new URL(baseCheckout, window.location.origin);
    
    // Tracking parameters to preserve for conversion tracking
    const trackingKeys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'src',
      'sck',
      'fbclid',
      'gclid',
      'ttclid',
      'ref',
      'aff',
      'bid'
    ];

    currentParams.forEach((value, key) => {
      const lowerKey = key.toLowerCase();
      if (
        trackingKeys.includes(lowerKey) || 
        lowerKey.startsWith('utm_') || 
        lowerKey.startsWith('src') ||
        lowerKey.startsWith('fbc') ||
        lowerKey.startsWith('fbp')
      ) {
        urlObj.searchParams.set(key, value);
      }
    });

    return urlObj.toString();
  } catch (e) {
    return baseCheckout;
  }
}

/**
 * Safely redirects to the checkout URL preserving tracking parameters and firing pixel events
 */
export function redirectToCheckout(
  targetCheckoutUrl?: string, 
  eventOptions?: { productName?: string; price?: number }
): void {
  const targetUrl = buildCheckoutUrlWithUtms(targetCheckoutUrl);

  if (!targetUrl || targetUrl === '#oferta' || !targetUrl.startsWith('http')) {
    const offerSection = typeof document !== 'undefined' ? document.getElementById('oferta') : null;
    if (offerSection) {
      offerSection.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }

  // Fire Facebook / TikTok Pixel InitiateCheckout if present
  try {
    // @ts-ignore
    if (typeof window.fbq === 'function') {
      // @ts-ignore
      window.fbq('track', 'InitiateCheckout', {
        content_name: eventOptions?.productName || 'Método Manjaro Natural 25 Dias',
        value: eventOptions?.price || 19.90,
        currency: 'BRL'
      });
    }
  } catch (e) {}

  try {
    // @ts-ignore
    if (typeof window.ttq === 'object' && typeof window.ttq.track === 'function') {
      // @ts-ignore
      window.ttq.track('InitiateCheckout', {
        content_name: eventOptions?.productName || 'Método Manjaro Natural 25 Dias',
        value: eventOptions?.price || 19.90,
        currency: 'BRL'
      });
    }
  } catch (e) {}

  try {
    // @ts-ignore
    if (Array.isArray(window.dataLayer)) {
      // @ts-ignore
      window.dataLayer.push({
        event: 'initiate_checkout',
        ecommerce: {
          currency: 'BRL',
          value: eventOptions?.price || 19.90,
          items: [{
            item_name: eventOptions?.productName || 'Método Manjaro Natural 25 Dias',
            price: eventOptions?.price || 19.90
          }]
        }
      });
    }
  } catch (e) {}

  // Safe navigation
  try {
    if (typeof window !== 'undefined') {
      const newWin = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (!newWin) {
        window.location.href = targetUrl;
      }
    }
  } catch (err) {
    if (typeof window !== 'undefined') {
      window.location.href = targetUrl;
    }
  }
}
