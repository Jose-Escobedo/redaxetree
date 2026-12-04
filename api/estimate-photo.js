// POST /api/estimate-photo — stores one photo attached to an estimate request in a PRIVATE
// Vercel Blob store and returns a permanent link on the site's own domain (/photos/<id>.<ext>,
// served by api/photo.js). Needs a Blob store connected to the project (BLOB_READ_WRITE_TOKEN).
import { put } from '@vercel/blob';
import { json, sniffImage, PHOTO_PREFIX } from './_lib/http.js';

// Vercel Functions accept request bodies up to 4.5 MB; photos are resized in the browser first (~0.3–2.5 MB).
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request) {
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BYTES) return json(413, { error: 'File too large' });

  const bytes = new Uint8Array(await request.arrayBuffer());
  if (!bytes.length) return json(400, { error: 'Empty upload' });
  if (bytes.length > MAX_BYTES) return json(413, { error: 'File too large' });

  const kind = sniffImage(bytes);
  if (!kind) return json(415, { error: 'Only JPG, PNG, WebP or HEIC images are accepted' });

  const key = `${crypto.randomUUID()}.${kind.ext}`;
  try {
    await put(PHOTO_PREFIX + key, Buffer.from(bytes), {
      access: 'private',
      addRandomSuffix: false,
      contentType: kind.type,
    });
  } catch (err) {
    console.error('blob put failed', err);
    return json(500, { error: 'Storage unavailable' });
  }

  return json(200, { url: new URL(`/photos/${key}`, request.url).href });
}
