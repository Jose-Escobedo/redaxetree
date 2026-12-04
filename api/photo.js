// GET /photos/<uuid>.<ext> (rewritten to /api/photo?key=… in vercel.json)
// Serves a photo stored by api/estimate-photo.js from the private Blob store.
// Links are unguessable (random UUID) and kept out of search engines.
import { get } from '@vercel/blob';
import { PHOTO_KEY, PHOTO_PREFIX } from './_lib/http.js';

const notFound = () => new Response('Not found', { status: 404, headers: { 'x-robots-tag': 'noindex, nofollow' } });

export async function GET(request) {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!PHOTO_KEY.test(key)) return notFound();

  let result;
  try {
    result = await get(PHOTO_PREFIX + key, { access: 'private' });
  } catch (err) {
    console.error('blob get failed', err);
    return notFound();
  }
  if (!result) return notFound();

  return new Response(result.stream, {
    headers: {
      'content-type': result.blob.contentType || 'application/octet-stream',
      'content-disposition': `inline; filename="estimate-photo.${key.split('.').pop()}"`,
      'cache-control': 'private, max-age=31536000, immutable',
      'x-robots-tag': 'noindex, nofollow',
      'x-content-type-options': 'nosniff',
    },
  });
}
