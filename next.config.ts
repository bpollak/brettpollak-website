import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    // GitHub Pages serves static files only, so there is no request-time
    // optimizer. `npm run build` pre-generates resized WebP variants
    // (scripts/generate-image-variants.mjs, wired as `prebuild`) and the custom
    // loader maps each srcset width to one of them.
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
    // Keep in sync with VARIANT_WIDTHS in the script and the loader.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
  },
};

export default nextConfig;
