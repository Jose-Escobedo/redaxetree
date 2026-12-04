import catalog from '@/data/photos.json';
import images from '@/data/images.generated.json';
import { services } from '@/data/services';
import { getDict } from '@/i18n/dictionaries';
import Gallery from './Gallery';

/** Server wrapper: resolves photo data so the client bundle never ships the full manifest. */
export default function ProjectGallery({ lang, only }) {
  const t = getDict(lang);
  const nameOf = Object.fromEntries(services.map((s) => [s.slug, s[lang].name]));
  const items = catalog.photos
    .filter((p) => p.publish && !p.logo && p.gallery !== false && (!only || p.category === only))
    .map((p) => {
      const img = images.photos[p.id];
      return {
        id: p.id,
        categoryLabel: nameOf[p.category] || '',
        alt: p.alt[lang] || p.alt.en,
        // compact: the client rebuilds srcsets from id + hash + widths (keeps the HTML payload small)
        hash: img.hash,
        widths: img.widths,
        w: img.w,
        h: img.h,
        color: img.color,
      };
    });
  if (!items.length) return null;
  return <Gallery items={items} t={t.gallery} showTags={!only} />;
}
