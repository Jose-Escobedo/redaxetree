import { site } from '@/config/site';
import { services } from '@/data/services';

export const dynamic = 'force-static';

const paths = ['/', ...services.map((s) => `/${s.slug}`), '/contact', '/privacy-policy', '/accessibility'];

export default function sitemap() {
  return paths.flatMap((p) => {
    const en = site.url + (p === '/' ? '/' : p);
    const es = site.url + (p === '/' ? '/es' : `/es${p}`);
    const languages = { en, es };
    return [
      { url: en, alternates: { languages }, priority: p === '/' ? 1 : 0.7 },
      { url: es, alternates: { languages }, priority: p === '/' ? 0.9 : 0.6 },
    ];
  });
}
