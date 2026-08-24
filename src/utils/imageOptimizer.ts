/**
 * Image CDN Optimizer Utility
 * Converts heavy external images (like 4MB PNGs from ibb.co) into lightweight, high-performance WebP formats
 * delivered via Cloudflare global edge CDN with fallback to the raw URL.
 */

export function getFastCdnImageUrl(rawUrl: string, width = 640, quality = 82): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';

  // Clean hash parameters if present
  const cleanUrl = rawUrl.split('#')[0].trim();
  if (!cleanUrl) return '';

  // If it's already a data URI or local blob/svg, don't proxy
  if (cleanUrl.startsWith('data:') || cleanUrl.startsWith('blob:') || cleanUrl.endsWith('.svg')) {
    return cleanUrl;
  }

  // If already proxied
  if (cleanUrl.includes('wsrv.nl') || cleanUrl.includes('images.weserv.nl')) {
    return cleanUrl;
  }

  try {
    // Strip http/https protocol prefix for wsrv.nl proxy format
    const encoded = encodeURIComponent(cleanUrl);
    return `https://wsrv.nl/?url=${encoded}&w=${width}&q=${quality}&output=webp&il`;
  } catch {
    return cleanUrl;
  }
}
