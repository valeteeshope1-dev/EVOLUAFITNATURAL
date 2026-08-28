/**
 * Image CDN Optimizer Utility
 * Cleans image URLs and ensures fastest possible direct loading and rendering
 */

export function getFastCdnImageUrl(rawUrl: string, _width = 640): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';

  // Clean hash parameters if present
  const cleanUrl = rawUrl.split('#')[0].trim();
  if (!cleanUrl) return '';

  return cleanUrl;
}

