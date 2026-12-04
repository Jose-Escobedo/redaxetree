import catalog from '@/data/photos.json';
import images from '@/data/images.generated.json';
import { services } from '@/data/services';
import { getDict } from '@/i18n/dictionaries';
import Gallery from './Gallery';

/** Server wrapper: resolves photo data so the client bundle never ships the full manifest. */
export default function ProjectGallery({ lang, only, initial = 12 }) {
  const t = getDict(lang);
  const nameOf = Object.fromEntries(services.map((s) => [s.slug, s[lang].name]));
  const items = catalog.photos
    .filter((p) => p.publish && !p.logo && p.gallery !== false && (!only || p.category === only))
    .map((p) => {
      const img = images.photos[p.id];
      return {
        id: p.id,
        category: p.category,
        categoryLabel: nameOf[p.category] || p.category,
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
  const present = new Set(items.map((i) => i.category));
  const categories = only ? null : services.filter((s) => present.has(s.slug)).map((s) => ({ value: s.slug, label: s[lang].name }));
  return <Gallery items={items} categories={categories} t={t.gallery} initial={initial} />;
}
