import images from '@/data/images.generated.json';
import catalog from '@/data/photos.json';

const byId = Object.fromEntries(catalog.photos.map((p) => [p.id, p]));

export const photoAlt = (id, lang) => byId[id]?.alt?.[lang] || byId[id]?.alt?.en || '';
export const photoMeta = (id) => byId[id];
export const imageData = (id) => images.photos[id];
export const ogImage = (key) => images.og[key] || images.og.default;

/**
 * Responsive <picture> with AVIF/WebP sources and a JPEG (or PNG) fallback.
 * `priority` = above the fold (eager + high fetch priority); everything else lazy-loads.
 */
export default function Picture({ id, lang = 'en', alt, sizes = '100vw', priority = false, className, imgClassName, style }) {
  const img = images.photos[id];
  if (!img) return null;
  const { sources } = img;
  const fallbackSet = sources.jpg || sources.png;
  return (
    <picture className={className}>
      {sources.avif && <source type="image/avif" srcSet={sources.avif} sizes={sizes} />}
      {sources.webp && <source type="image/webp" srcSet={sources.webp} sizes={sizes} />}
      <img
        src={img.src}
        srcSet={fallbackSet}
        sizes={sizes}
        width={img.w}
        height={img.h}
        alt={alt ?? photoAlt(id, lang)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={imgClassName}
        style={{ backgroundColor: img.color, ...style }}
      />
    </picture>
  );
}
