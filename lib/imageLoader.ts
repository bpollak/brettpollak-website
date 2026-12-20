'use client';

import manifest from './imageVariantManifest.json';

// Must match VARIANT_WIDTHS in scripts/generate-image-variants.mjs.
const VARIANT_WIDTHS = [64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920];
const originalWidths: Record<string, number> = manifest;

/**
 * next/image loader for the static export. GitHub Pages cannot resize images
 * at request time, so `npm run build` pre-generates WebP variants
 * (scripts/generate-image-variants.mjs) and this maps each srcset width to one.
 *
 * Anything without variants (remote URLs, SVGs, images added since the last
 * build in `next dev`) is served as-is.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const original = originalWidths[src];
  // In dev the variants only exist after a build, so serve the original there.
  if (!original || process.env.NODE_ENV !== 'production') return src;
  const variant = VARIANT_WIDTHS.find(candidate => candidate >= width && candidate < original);
  if (variant) return `/img-opt${src}.${variant}.webp`;
  // Asked for the original's width or larger: the full-size WebP re-encode, or
  // the original itself when it is already WebP.
  return src.toLowerCase().endsWith('.webp') ? src : `/img-opt${src}.${original}.webp`;
}
