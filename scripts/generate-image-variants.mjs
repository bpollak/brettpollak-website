// Generates the resized WebP variants that lib/imageLoader.ts points
// next/image at, plus the manifest the loader reads.
//
// Why this exists: the site is a static export on GitHub Pages, so there is no
// request-time image optimizer. Without this, every <Image> served its full
// original (a 1200px, 900KB PNG for a 290px card). This runs as `prebuild`,
// writes public/img-opt/<original path>.<width>.webp for each standard width
// below the original's, and records each original's width in
// lib/imageVariantManifest.json.
//
// Originals are never modified, so this is safe to re-run. Variants are build
// output (gitignored); the manifest is committed so lint and typecheck work
// without a build, and is rewritten here on every build so it cannot go stale
// in what ships.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const outDir = path.join(publicDir, 'img-opt');
const manifestPath = path.join(root, 'lib', 'imageVariantManifest.json');

// Keep in sync with deviceSizes + imageSizes in next.config.ts: these are the
// only widths next/image ever asks the loader for.
export const VARIANT_WIDTHS = [64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920];
const QUALITY = 80;

// Never rendered through next/image: link-preview cards must stay PNG/JPEG at
// their exact size, favicons are served as-is, and media icons are 64px tiles
// rendered with `unoptimized`.
const SKIP = [/^img-opt\//, /^media-icons\//, /^tritonai\/demos\//, /(^|\/)favicon/, /-og\.png$/, /og-card/, /-social\.(png|jpg)$/i, /^read-full-story-btn\.png$/];
// ...except the social cards the project pages reuse as card art.
const FORCE = [/^pocket-relay-social\.png$/, /^horse-racing-companion-social\.jpg$/];

function walk(dir, base = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    return entry.isDirectory() ? walk(path.join(dir, entry.name), rel) : [rel];
  });
}

const sources = walk(publicDir)
  .filter(rel => /\.(png|jpe?g|webp)$/i.test(rel))
  .filter(rel => FORCE.some(re => re.test(rel)) || !SKIP.some(re => re.test(rel)))
  .sort();

const manifest = {};
const expected = new Set();
let written = 0;
let bytesIn = 0;
let bytesOut = 0;

for (const rel of sources) {
  const input = path.join(publicDir, rel);
  const { width } = await sharp(input).metadata();
  if (!width || width <= VARIANT_WIDTHS[0]) continue;
  manifest[`/${rel}`] = width;
  const sourceStat = fs.statSync(input);
  bytesIn += sourceStat.size;
  // Every standard width below the original, plus the original width itself
  // re-encoded as WebP (already-WebP originals are served directly at full size).
  const widths = VARIANT_WIDTHS.filter(w => w < width);
  if (!/\.webp$/i.test(rel)) widths.push(width);
  for (const w of widths) {
    const output = path.join(outDir, `${rel}.${w}.webp`);
    expected.add(output);
    if (fs.existsSync(output) && fs.statSync(output).mtimeMs >= sourceStat.mtimeMs) continue;
    fs.mkdirSync(path.dirname(output), { recursive: true });
    await sharp(input).resize({ width: w }).webp({ quality: QUALITY, effort: 4 }).toFile(output);
    written += 1;
  }
  const largest = widths.at(-1);
  if (largest) bytesOut += fs.statSync(path.join(outDir, `${rel}.${largest}.webp`)).size;
}

// Drop variants whose original was removed or renamed.
if (fs.existsSync(outDir)) {
  for (const rel of walk(outDir)) {
    const file = path.join(outDir, rel);
    if (!expected.has(file)) fs.rmSync(file);
  }
}

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`generate-image-variants: ${Object.keys(manifest).length} image(s), ${expected.size} variant(s) (${written} written).`);
console.log(`  originals ${(bytesIn / 1048576).toFixed(1)}MB -> largest variants ${(bytesOut / 1048576).toFixed(1)}MB`);
