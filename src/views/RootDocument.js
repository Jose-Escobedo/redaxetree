import Script from 'next/script';
import { Public_Sans, Zilla_Slab } from 'next/font/google';
import { site } from '@/config/site';
import { reviews } from '@/data/reviews';
import { imageData } from '@/components/Picture';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteEffects from '@/components/SiteEffects';
import { getDict } from '@/i18n/dictionaries';
import { businessSchema, JsonLd } from '@/lib/seo';
import '@/styles/globals.css';

// Display: a slab serif that echoes the logo's lettering. Body: a plain, very legible sans.
const zilla = Zilla_Slab({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'optional', variable: '--font-zilla' });
const publicSans = Public_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-public-sans' });

export const viewport = { themeColor: '#121814', width: 'device-width', initialScale: 1 };

export const baseMetadata = {
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false },
};

export default function RootDocument({ lang, children }) {
  const t = getDict(lang);
  const logoData = imageData('logo');
  // small PNG as the fallback src; browsers pick the WebP renditions from srcset
  const logo = { src: logoData.sources.png.split(' ')[0], srcSet: logoData.sources.webp, w: logoData.w, h: logoData.h };
  return (
    <html lang={lang} className={`${zilla.variable} ${publicSans.variable}`}>
      <head>
        {/* Enables scroll-reveal styles only when JS runs (content stays visible without JS). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {site.gaId && (
          /* GA4 command queue: events are queued here and sent once gtag.js loads (lazily, below). */
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`,
            }}
          />
        )}
        <JsonLd data={businessSchema(lang)} />
      </head>
      <body>
        <a className="skip-link" href="#main">{t.skip}</a>
        <Header
          lang={lang}
          t={{ nav: t.nav, hablamos: t.hablamos, license: t.license, switchTo: t.switchTo, switchToShort: t.switchToShort, switchLabel: t.switchLabel, footer: { home: t.footer.home }, home: { servicesHelp: t.home.servicesHelp, freeEstimates: t.home.freeEstimates } }}
          logo={logo}
          hasReviews={reviews.length > 0}
        />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer lang={lang} logo={logo} />
        <SiteEffects />
        {site.gaId && <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="lazyOnload" />}
      </body>
    </html>
  );
}
