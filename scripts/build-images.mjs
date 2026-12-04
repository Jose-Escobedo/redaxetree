// Builds responsive, content-hashed renditions of the photos in assets/originals.
//   - originals are never modified
//   - output: public/img/<id>-<width>.<hash>.<avif|webp|jpg|png>
//   - manifest: src/data/images.generated.json (read by <Picture>)
//   - unchanged inputs are skipped (filenames are hashes of input + settings)
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ORIGINALS = path.join(ROOT, 'assets/originals');
const OUT_DIR = path.join(ROOT, 'public/img');
const MANIFEST = path.join(ROOT, 'src/data/images.generated.json');
const catalog = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/photos.json'), 'utf8'));

const SETTINGS = {
  widths: [320, 480, 800, 1200, 1600],
  largeExtra: [2400],
  logoWidths: [240, 480],
  avif: { quality: 50, effort: 4 },
  webp: { quality: 72, effort: 4 },
  jpg: { quality: 76, mozjpeg: true, progressive: true },
  og: { width: 1200, height: 630, quality: 80 },
  version: 2,
};

// Social preview (Open Graph) image per page key. Services without their own photo use 'default'.
const OG = {
  default: 'removal-pine-climber',
  'tree-removal': 'removal-pine-climber',
  'tree-trimming': 'trim-large-tree-house',
  'palm-tree-service': 'palm-before',
};

const written = new Set();
const exists = async (p) => !!(await fs.stat(p).catch(() => null));
const hashOf = (buf, extra) =>
  crypto.createHash('sha1').update(buf).update(JSON.stringify(SETTINGS)).update(extra).digest('hex').slice(0, 8);

async function emit(name, render) {
  const file = path.join(OUT_DIR, name);
  written.add(name);
  if (!(await exists(file))) await fs.writeFile(file, await render());
  return `/img/${name}`;
}

// The logo is full-colour artwork on a transparent square: crop the empty margin so it renders larger.
// sharp's trim() can't be used: the file has a few stray opaque pixels at its corners. Instead, keep
// only the rows/columns that contain a meaningful number of visible pixels.
async function trimmedLogo(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const rows = new Array(h).fill(0);
  const cols = new Array(w).fill(0);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (data[(y * w + x) * 4 + 3] > 16) {
        rows[y]++;
        cols[x]++;
      }
  const MIN = 8;
  const first = (arr) => arr.findIndex((n) => n >= MIN);
  const last = (arr) => arr.length - 1 - [...arr].reverse().findIndex((n) => n >= MIN);
  const left = first(cols), top = first(rows);
  const PAD = 4;
  const box = {
    left: Math.max(0, left - PAD),
    top: Math.max(0, top - PAD),
    width: Math.min(w, last(cols) + PAD + 1) - Math.max(0, left - PAD),
    height: Math.min(h, last(rows) + PAD + 1) - Math.max(0, top - PAD),
  };
  return sharp(input).extract(box).png().toBuffer();
}

async function processPhoto(p) {
  const original = await fs.readFile(path.join(ORIGINALS, p.file));
  const hash = hashOf(original, p.id + (p.logo ? '-trim2' : '') + (p.crop ? JSON.stringify(p.crop) : ''));
  const input = p.logo ? await trimmedLogo(original) : original;
  // .rotate() applies EXIF orientation; metadata is stripped by default.
  // An optional `crop` in photos.json ({left, top, width, height}, in oriented pixels) is applied here,
  // so the original file is never edited.
  const base = () => {
    const img = sharp(input, { failOn: 'none' }).rotate();
    return p.crop ? img.extract(p.crop) : img;
  };
  const meta = await base().toBuffer({ resolveWithObject: true }).then((r) => r.info);
  const { width: W, height: H } = meta;

  const formats = p.logo ? ['webp', 'png'] : ['avif', 'webp', 'jpg'];
  let widths = p.logo ? SETTINGS.logoWidths : [...SETTINGS.widths, ...(p.large ? SETTINGS.largeExtra : [])];
  widths = widths.filter((w) => w <= W);
  // photos also get their full width (up to 1600); logos stay at their small fixed sizes
  if (!widths.length || (!p.logo && widths[widths.length - 1] < Math.min(W, 1600))) widths.push(W);
  widths = [...new Set(widths)].sort((a, b) => a - b);

  const sources = {};
  for (const fmt of formats) {
    const parts = [];
    for (const w of widths) {
      const url = await emit(`${p.id}-${w}.${hash}.${fmt}`, () => {
        const img = base().resize({ width: w, withoutEnlargement: true });
        if (fmt === 'avif') return img.avif(SETTINGS.avif).toBuffer();
        if (fmt === 'webp') return img.webp(SETTINGS.webp).toBuffer();
        if (fmt === 'png') return img.png({ compressionLevel: 9 }).toBuffer(); // no palette: the logo has gradients
        return img.flatten({ background: '#ffffff' }).jpeg(SETTINGS.jpg).toBuffer();
      });
      parts.push(`${url} ${w}w`);
    }
    sources[fmt] = parts.join(', ');
  }
  const fallbackFmt = p.logo ? 'png' : 'jpg';
  const mid = widths.find((w) => w >= 800) || widths[widths.length - 1];
  const { dominant } = await base().resize(32).stats();
  const color = `#${[dominant.r, dominant.g, dominant.b].map((c) => c.toString(16).padStart(2, '0')).join('')}`;

  return {
    w: W,
    h: H,
    hash,
    widths,
    color,
    sources,
    src: `/img/${p.id}-${mid}.${hash}.${fallbackFmt}`,
    largest: `/img/${p.id}-${widths[widths.length - 1]}.${hash}.${fallbackFmt}`,
    _input: input,
    _ogPosition: p.ogPosition,
  };
}

async function buildOg(key, photo, logoInput) {
  const input = photo._input;
  // includes the logo's bytes, so a new logo regenerates every preview
  const hash = hashOf(Buffer.concat([input, logoInput]), `og-${key}-v1-${photo._ogPosition || ''}`);
  return emit(`og-${key}.${hash}.jpg`, async () => {
    const { width, height, quality } = SETTINGS.og;
    const shade = Buffer.from(
      `<svg width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
        `<stop offset="0" stop-color="#121814" stop-opacity="0.1"/><stop offset="1" stop-color="#121814" stop-opacity="0.8"/>` +
        `</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>` +
        `<rect x="0" y="${height - 8}" width="${width}" height="8" fill="#b3261e"/></svg>`
    );
    // the full-colour badge, bottom left
    const logo = await sharp(logoInput).resize({ height: 220 }).png().toBuffer();
    return sharp(input, { failOn: 'none' })
      .rotate()
      // photos.json `ogPosition` (e.g. "top") overrides the automatic crop
      .resize(width, height, { fit: 'cover', position: photo._ogPosition || 'attention' })
      .composite([
        { input: shade, top: 0, left: 0 },
        { input: logo, left: 48, top: height - 48 - 220 },
      ])
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
  });
}

const t0 = Date.now();
await fs.mkdir(OUT_DIR, { recursive: true });
const published = catalog.photos.filter((p) => p.publish);
const manifest = { photos: {}, og: {} };

// small pool of workers: sharp is already multi-threaded per image
const queue = [...published];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (queue.length) {
      const p = queue.shift();
      manifest.photos[p.id] = await processPhoto(p);
    }
  })
);

const logoInput = manifest.photos.logo._input;
for (const [key, id] of Object.entries(OG)) manifest.og[key] = await buildOg(key, manifest.photos[id], logoInput);

for (const entry of Object.values(manifest.photos)) {
  delete entry._input;
  delete entry._ogPosition;
}

// remove renditions that are no longer referenced
let removed = 0;
for (const f of await fs.readdir(OUT_DIR)) {
  if (!written.has(f)) {
    await fs.unlink(path.join(OUT_DIR, f));
    removed++;
  }
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(
  `images: ${published.length} photos, ${written.size} files in public/img (${removed} stale removed) in ${((Date.now() - t0) / 1000).toFixed(1)}s`
);
