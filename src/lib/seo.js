import { site, hasLicense } from '@/config/site';
import { services } from '@/data/services';
import { ogImage, imageData } from '@/components/Picture';
import { localePath } from '@/i18n/dictionaries';

/** Per-page metadata: unique title/description, canonical, hreflang and social preview. */
export function buildMetadata({ lang, path = '/', title, description, ogKey = 'default' }) {
  const enPath = localePath('en', path);
  const esPath = localePath('es', path);
  const self = lang === 'es' ? esPath : enPath;
  const image = { url: ogImage(ogKey), width: 1200, height: 630, alt: site.name };
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: self,
      languages: { en: enPath, es: esPath, 'x-default': enPath },
    },
    openGraph: {
      type: 'website',
      url: self,
      siteName: site.name,
      title,
      description,
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: lang === 'es' ? ['en_US'] : ['es_US'],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

/**
 * LocalBusiness structured data. No ratings or reviews (none collected yet, and self-served
 * review markup isn't eligible for stars anyway) and no street address (none confirmed).
 */
export function businessSchema(lang) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    description:
      lang === 'es'
        ? 'Remoción y poda de árboles, palmeras, molienda de troncos, limpieza por tormentas y limpieza de terrenos en Los Ángeles.'
        : 'Tree removal, trimming, palm tree service, stump grinding, storm cleanup and land clearing in Los Angeles.',
    url: site.url + localePath(lang, '/'),
    image: site.url + ogImage('default'),
    logo: site.url + imageData('logo').largest,
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'US' },
    areaServed: site.serviceCities.map((c) => ({ '@type': c.type, name: `${c.en}, CA` })),
    knowsLanguage: site.speaksSpanish ? ['en', 'es'] : ['en'],
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.en.name } })),
  };
  if (site.phoneSchema) data.telephone = site.phoneSchema;
  if (site.email) data.email = site.email;
  const sameAs = [site.instagram, site.reviewsUrl].filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  if (site.owner) data.founder = { '@type': 'Person', name: site.owner };
  if (hasLicense()) {
    data.hasCredential = {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: `California Contractor License #${site.licenseNumber}`,
      recognizedBy: { '@type': 'GovernmentOrganization', name: 'Contractors State License Board' },
    };
  }
  return data;
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
