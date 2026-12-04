import Link from 'next/link';
import { site } from '@/config/site';
import { getService, services } from '@/data/services';
import { getDict, fmt, localePath } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { Placeholder, SectionHead, pl } from '@/components/Bits';
import EstimateLink from '@/components/EstimateLink';
import Icon from '@/components/Icon';
import ProjectGallery from '@/components/ProjectGallery';
import { Estimate, Faq, Hero, PageHero, Process, Reviews, ServiceArea, ServicesIndex, Team, TrustStrip } from '@/components/Sections';
import { PrivacyContent } from './privacy';
import { AccessibilityContent } from './accessibility';

const crumbHome = (lang, t) => ({ href: localePath(lang, '/'), label: t.footer.home });

/* ---------------- Home ---------------- */
export const homeMetadata = (lang) => {
  const t = getDict(lang);
  return buildMetadata({ lang, path: '/', title: { absolute: t.home.metaTitle }, description: t.home.metaDescription });
};

export function HomePage({ lang }) {
  const t = getDict(lang);
  return (
    <>
      <Hero lang={lang} />
      <TrustStrip lang={lang} />
      <ServicesIndex lang={lang} />
      <section className="section section--white" id="work" aria-labelledby="work-title">
        <div className="container">
          <SectionHead eyebrow={t.home.workEyebrow} title={t.home.workTitle} intro={t.home.workIntro} id="work-title" />
          <ProjectGallery lang={lang} />
        </div>
      </section>
      <Process lang={lang} />
      <Team lang={lang} />
      <Reviews lang={lang} />
      <ServiceArea lang={lang} />
      <Faq lang={lang} />
      <Estimate lang={lang} page={localePath(lang, '/')} />
    </>
  );
}

/* ---------------- Service pages ---------------- */
export const serviceParams = () => services.map((s) => ({ service: s.slug }));

export const serviceMetadata = (lang, slug) => {
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    lang,
    path: `/${slug}`,
    title: { absolute: `${s[lang].title} | ${site.name}` },
    description: s[lang].meta,
    ogKey: slug,
  });
};

export function ServicePage({ lang, slug }) {
  const t = getDict(lang);
  const s = getService(slug);
  const c = s[lang];
  const others = services.filter((o) => o.slug !== slug);
  return (
    <>
      <PageHero
        lang={lang}
        title={c.title}
        lede={c.card}
        photo={s.hero}
        icon={s.icon}
        crumbs={[crumbHome(lang, t), { href: `${lang === 'es' ? '/es' : ''}/#services`, label: t.nav.services }, { label: c.name }]}
      />
      <section className="section" aria-labelledby="scope-title">
        <div className="container scope">
          <div data-reveal>
            <p className="eyebrow">{t.service.whatWeDo}</p>
            <h2 className="h2" id="scope-title">{c.name}</h2>
            <p className="lede">{c.intro}</p>
            <p className="chips__label">{t.service.otherServices}</p>
            <div className="chips">
              {others.map((o) => (
                <Link key={o.slug} className="chip" href={localePath(lang, `/${o.slug}`)}>
                  <Icon name={o.icon} />
                  {o[lang].name}
                </Link>
              ))}
            </div>
          </div>
          <div className="scope__card" data-reveal>
            <ul className="checklist" role="list">
              {c.points.map((p) => (
                <li key={p}><Icon name="check" />{p}</li>
              ))}
            </ul>
            <EstimateLink lang={lang} className="btn btn--primary btn--block">
              {t.home.estimateTitle}
              <Icon name="arrow" />
            </EstimateLink>
          </div>
        </div>
      </section>
      {/* No photos yet = no gallery section (a placeholder shows only while placeholders are on) */}
      {s.hero ? (
        <section className="section section--white" aria-labelledby="gallery-title">
          <div className="container">
            <SectionHead eyebrow={c.name} title={t.service.galleryTitle} id="gallery-title" />
            <ProjectGallery lang={lang} only={slug} />
          </div>
        </section>
      ) : (
        site.showPlaceholders && (
          <section className="section section--white">
            <div className="container">
              <Placeholder lang={lang}>
                {pl(
                  lang,
                  `Photos of ${s.en.name.toLowerCase()} jobs: add them to assets/originals and photos.json with category "${slug}", then set hero and card in services.js.`,
                  `Fotos de trabajos de ${s.es.name.toLowerCase()}: agréguelas a assets/originals y a photos.json con la categoría "${slug}", y luego llene hero y card en services.js.`
                )}
              </Placeholder>
            </div>
          </section>
        )
      )}
      <Process lang={lang} />
      <Estimate lang={lang} defaultType={slug} page={localePath(lang, `/${slug}`)} />
    </>
  );
}

/* ---------------- Contact ---------------- */
export const contactMetadata = (lang) => {
  const t = getDict(lang);
  return buildMetadata({
    lang,
    path: '/contact',
    title: { absolute: t.contact.metaTitle },
    description: fmt(t.contact.metaDescription, { phone: site.phoneDisplay }),
  });
};

export function ContactPage({ lang }) {
  const t = getDict(lang);
  return (
    <>
      <PageHero lang={lang} title={t.contact.title} lede={t.contact.intro} actions={false} crumbs={[crumbHome(lang, t), { label: t.nav.contact }]} />
      <Estimate lang={lang} page={localePath(lang, '/contact')} title={t.contact.formTitle} />
      {site.instagram ? (
        <section className="section section--white" aria-labelledby="ig-title">
          <div className="container center">
            <h2 className="h2 h2--sm" id="ig-title">{t.contact.followWork}</h2>
            <p className="center__actions">
              <a className="btn btn--outline" href={site.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" />
                {site.instagramHandle || 'Instagram'}
                <span className="sr-only"> (Instagram)</span>
              </a>
            </p>
          </div>
        </section>
      ) : (
        site.showPlaceholders && (
          <section className="section section--white">
            <div className="container">
              <Placeholder lang={lang}>
                {pl(lang, 'Instagram link: set instagram and instagramHandle in site.js to show it here and in the footer.', 'Enlace de Instagram: llene instagram e instagramHandle en site.js para mostrarlo aquí y en el pie de página.')}
              </Placeholder>
            </div>
          </section>
        )
      )}
    </>
  );
}

/* ---------------- Privacy ---------------- */
export const privacyMetadata = (lang) => {
  const t = getDict(lang);
  return buildMetadata({ lang, path: '/privacy-policy', title: { absolute: t.privacy.metaTitle }, description: t.privacy.metaDescription });
};

export function PrivacyPage({ lang }) {
  const t = getDict(lang);
  return (
    <>
      <PageHero lang={lang} title={t.privacy.title} actions={false} crumbs={[crumbHome(lang, t), { label: t.privacy.title }]} />
      <section className="section section--white">
        <div className="container">
          {t.privacy.translationNote && <p className="note">{t.privacy.translationNote}</p>}
          <div lang="en">
            <PrivacyContent />
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Accessibility ---------------- */
export const accessibilityMetadata = (lang) => {
  const t = getDict(lang);
  return buildMetadata({ lang, path: '/accessibility', title: { absolute: t.accessibility.metaTitle }, description: t.accessibility.metaDescription });
};

export function AccessibilityPage({ lang }) {
  const t = getDict(lang);
  return (
    <>
      <PageHero lang={lang} title={t.accessibility.title} actions={false} crumbs={[crumbHome(lang, t), { label: t.accessibility.title }]} />
      <section className="section section--white">
        <div className="container">
          {t.accessibility.translationNote && <p className="note">{t.accessibility.translationNote}</p>}
          <div lang="en">
            <AccessibilityContent />
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- 404 ---------------- */
export function NotFoundContent({ lang }) {
  const t = getDict(lang);
  return (
    <section className="container not-found">
      <div>
        <p className="eyebrow">404</p>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Link className="btn btn--primary" href={localePath(lang, '/')}>{t.notFound.home}</Link>
      </div>
    </section>
  );
}
