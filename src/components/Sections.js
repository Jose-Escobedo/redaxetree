import Link from 'next/link';
import { site, hasLicense } from '@/config/site';
import { reviews } from '@/data/reviews';
import { services } from '@/data/services';
import { getDict, fmt, localePath } from '@/i18n/dictionaries';
import { CallButton, Placeholder, SectionHead, Stars, pl } from './Bits';
import EstimateForm from './EstimateForm';
import EstimateLink from './EstimateLink';
import Icon from './Icon';
import Picture from './Picture';

const listFormat = (items, lang) =>
  new Intl.ListFormat(lang === 'es' ? 'es' : 'en', { style: 'long', type: 'conjunction' }).format(items);

const allFiveStars = reviews.length > 0 && reviews.every((r) => r.rating === 5);
// First sentence of a review, quoted word for word (used as a short excerpt in the hero).
const firstSentence = (text) => (text.match(/^.+?[.!?](?=\s|$)/) || [text])[0];

/* ---------------- Home hero ---------------- */
export function Hero({ lang }) {
  const t = getDict(lang);
  const featured = reviews[0];
  return (
    <section className="hero rings on-dark" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="eyebrow"><Icon name="axe" />{t.home.eyebrow}</p>
          <h1 id="hero-title">{t.home.h1}</h1>
          <p className="hero__lede">{t.home.lede}</p>
          <div className="hero__actions">
            <EstimateLink lang={lang} className="btn btn--primary">
              {t.home.estimateTitle}
              <Icon name="arrow" />
            </EstimateLink>
            <CallButton lang={lang} className="btn btn--outline-light" />
          </div>
          {reviews.length > 0 && (
            <a className="hero__proof" href={`${lang === 'es' ? '/es' : ''}/#reviews`}>
              <Stars n={5} lang={lang} />
              <span>{allFiveStars ? fmt(t.home.reviewProof, { n: reviews.length }) : t.home.reviewsTitle}</span>
            </a>
          )}
        </div>
        <div className="hero__media">
          <div className="hero__frame">
            <Picture id="removal-pine-climber" lang={lang} sizes="(max-width: 900px) 100vw, 560px" priority />
          </div>
          <p className="stamp" aria-hidden="true">
            <span>{t.home.stampTop}</span>
            <strong>{t.home.stampBottom}</strong>
          </p>
          {featured && (
            <figure className="hero__review">
              <Stars n={featured.rating} lang={lang} />
              <blockquote lang={featured.lang || 'en'}>
                <p>“{firstSentence(featured.text)}”</p>
              </blockquote>
              <figcaption>{featured.name}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust strip (right under the hero) ---------------- */
export function TrustStrip({ lang }) {
  const t = getDict(lang);
  const items = [
    ['check', t.home.freeEstimates],
    ['house', t.home.resCom],
    ['broom', t.home.cleanup],
    site.speaksSpanish && ['chat', t.hablamos, 'es'],
    ['pin', `${t.home.areaBig} ${t.home.areaBigSub}`],
    site.yearsInBusiness && ['check', `${site.yearsInBusiness} ${t.home.teamYears.toLowerCase()}`],
    hasLicense() && ['shield', fmt(t.license, { license: site.licenseNumber })],
  ].filter(Boolean);
  return (
    <div className="trust on-dark">
      <ul className="container trust__list" role="list">
        {items.map(([icon, text, l]) => (
          <li key={text} lang={l}>
            <Icon name={icon} />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Services index ---------------- */
export function ServicesIndex({ lang }) {
  const t = getDict(lang);
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead eyebrow={t.home.servicesEyebrow} title={t.home.servicesTitle} intro={t.home.servicesIntro} id="services-title" center />
        <ul className="cards" role="list">
          {services.map((s) => (
            <li key={s.slug} data-reveal>
              <Link className="card" href={localePath(lang, `/${s.slug}`)}>
                <span className="card__icon"><Icon name={s.icon} /></span>
                <span className="card__name">{s[lang].name}</span>
                <span className="card__desc">{s[lang].card}</span>
                <span className="card__more">
                  {t.service.learnMore}
                  <Icon name="arrow" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="help-row" data-reveal>
          <p>{t.home.servicesHelp}</p>
          <EstimateLink lang={lang} className="btn btn--dark">
            <Icon name="camera" />
            {t.home.estimateTitle}
          </EstimateLink>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process (timeline) ---------------- */
export function Process({ lang }) {
  const t = getDict(lang);
  return (
    <section className="section section--stone" id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} id="process-title" center />
        <ol className="timeline" role="list">
          {t.home.process.map((s, i) => (
            <li className="timeline__step" key={s.title} data-reveal>
              <span className="timeline__num" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Team / about ---------------- */
const VALUE_ICONS = ['shield', 'users', 'truck', 'house'];

export function Team({ lang }) {
  const t = getDict(lang);
  const hasMeta = site.owner || site.yearsInBusiness;
  return (
    <section className="section section--white" id="about" aria-labelledby="about-title">
      <div className="container about">
        <figure className="about__media" data-reveal>
          <Picture id="removal-trunk-sections" lang={lang} sizes="(max-width: 900px) 100vw, 520px" />
          <figcaption>{t.home.teamPhotoCaption}</figcaption>
        </figure>
        <div className="about__text" data-reveal>
          <p className="eyebrow">{t.home.teamEyebrow}</p>
          <h2 className="h2" id="about-title">{t.home.teamTitle}</h2>
          <p className="lede">{t.home.teamText[0]}</p>
          {t.home.teamText.slice(1).map((p) => (
            <p key={p} className="about__more">{p}</p>
          ))}
          <ul className="values" role="list">
            {t.home.values.map((v, i) => (
              <li key={v.title}>
                <span className="values__icon"><Icon name={VALUE_ICONS[i] || 'check'} /></span>
                <strong>{v.title}</strong>
                <span>{v.text}</span>
              </li>
            ))}
          </ul>
          {hasMeta ? (
            <div className="team-meta">
              {site.yearsInBusiness && (
                <p className="team-meta__years">
                  <span className="team-meta__num">{site.yearsInBusiness}</span>
                  <span className="team-meta__label">{t.home.teamYears}</span>
                </p>
              )}
              {site.owner && <p className="team-meta__owner">— {fmt(t.home.teamOwner, { owner: site.owner })}</p>}
            </div>
          ) : (
            <Placeholder lang={lang}>
              {pl(
                lang,
                'Owner name, years in business and a short story of how Red Axe started (set owner / yearsInBusiness in site.js). A photo of the owner or crew in Red Axe shirts would replace the photo on the left.',
                'Nombre del dueño, años en el negocio y una historia corta de cómo empezó Red Axe (owner / yearsInBusiness en site.js). Una foto del dueño o del equipo con camisas de Red Axe reemplazaría la foto de la izquierda.'
              )}
            </Placeholder>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
export function Reviews({ lang }) {
  const t = getDict(lang);
  if (!reviews.length && !site.showPlaceholders) return null;
  return (
    <section className="section" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHead eyebrow={t.home.reviewsEyebrow} title={t.home.reviewsTitle} id="reviews-title" center />
        {reviews.length ? (
          <ul className="reviews" role="list">
            {reviews.map((r) => (
              <li key={r.name} data-reveal>
                <figure className="review">
                  <span className="review__mark" aria-hidden="true">“</span>
                  <Stars n={r.rating} lang={lang} />
                  <blockquote lang={r.lang || 'en'}>
                    <p>{r.text}</p>
                  </blockquote>
                  <figcaption>
                    <span className="review__avatar" aria-hidden="true">{r.name.trim().charAt(0)}</span>
                    {r.name}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder lang={lang}>
            {pl(
              lang,
              'Real customer reviews, copied word for word, go in src/data/reviews.js. This section stays hidden until there is at least one.',
              'Reseñas reales de clientes, copiadas tal cual, van en src/data/reviews.js. Esta sección queda oculta hasta que haya al menos una.'
            )}
          </Placeholder>
        )}
        {site.reviewsUrl && reviews.length > 0 && (
          <p className="reviews__more">
            <a className="btn btn--outline" href={site.reviewsUrl} target="_blank" rel="noopener noreferrer">
              {t.home.reviewsMore}
              <Icon name="arrow" />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------------- Service area ---------------- */
export function ServiceArea({ lang }) {
  const t = getDict(lang);
  return (
    <section className="section section--ink rings on-dark" id="area" aria-labelledby="area-title">
      <div className="container area">
        <div className="area__text" data-reveal>
          <p className="eyebrow">{t.home.areaEyebrow}</p>
          <h2 className="h2" id="area-title">{t.home.areaTitle}</h2>
          <p className="lede">{t.home.areaText}</p>
          <p className="area__more">{t.home.areaMore}</p>
          <div className="area__actions">
            <CallButton lang={lang} className="btn btn--primary" />
          </div>
        </div>
        <ul className="city-chips" role="list" data-reveal>
          {site.serviceCities.map((c) => (
            <li key={c.en}><Icon name="pin" />{c[lang]}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq({ lang }) {
  const t = getDict(lang);
  const q = t.faq;
  const phone = site.phoneDisplay;
  const items = [
    [q.estimateQ, fmt(q.estimateA, { phone })],
    [q.servicesQ, q.servicesA],
    [q.emergencyQ, fmt(q.emergencyA, { phone })],
    [q.cleanupQ, q.cleanupA],
    [q.stumpQ, q.stumpA],
    [q.areaQ, fmt(q.areaA, { cities: listFormat(site.serviceCities.map((c) => c[lang]), lang) })],
  ];
  if (site.speaksSpanish) items.unshift([q.spanishQ, q.spanishA]);
  const licenseItem = hasLicense()
    ? [q.licenseQ, fmt(q.licenseA, { license: site.licenseNumber })]
    : site.showPlaceholders
      ? [q.licenseQ, null]
      : null;
  if (licenseItem) items.push(licenseItem);
  return (
    <section className="section section--white" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-layout__head" data-reveal>
          <p className="eyebrow">{t.home.faqEyebrow}</p>
          <h2 className="h2" id="faq-title">{t.home.faqTitle}</h2>
          <div className="ask-card">
            <p className="ask-card__title">{q.stillQ}</p>
            <p>{q.stillText}</p>
            <CallButton lang={lang} className="btn btn--primary btn--sm" />
          </div>
        </div>
        <div className="faq" data-reveal>
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span className="faq__icon"><Icon name="plus" /></span>
              </summary>
              <div className="faq__answer">
                {answer ? (
                  <p>{answer}</p>
                ) : (
                  <Placeholder lang={lang}>
                    {pl(
                      lang,
                      'Answer pending: CSLB license number (tree service is usually C-61/D-49) and insurance details. Appears once licenseNumber is set in site.js.',
                      'Respuesta pendiente: número de licencia CSLB (normalmente C-61/D-49 para árboles) y datos del seguro. Aparece al llenar licenseNumber en site.js.'
                    )}
                  </Placeholder>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Estimate ---------------- */
export function Estimate({ lang, defaultType, page, headingLevel = 'h2', title }) {
  const t = getDict(lang);
  const H = headingLevel;
  return (
    <section className="section section--stone" id="estimate" aria-labelledby="estimate-title">
      <div className="container estimate">
        <div className="estimate__aside rings on-dark">
          <p className="eyebrow">{t.home.estimateEyebrow}</p>
          <H className="h2" id="estimate-title" tabIndex={-1}>
            {title || t.home.estimateTitle}
          </H>
          <p className="lede">{t.home.estimateIntro}</p>
          <div className="contact-list">
            {site.phoneHref && (
              <a className="contact-item" href={site.phoneHref}>
                <span className="contact-item__icon"><Icon name="phone" /></span>
                <span>
                  <span className="contact-item__label">{t.contact.phone}</span>
                  <span className="contact-item__value">{site.phoneDisplay}</span>
                </span>
              </a>
            )}
            {site.email && (
              <a className="contact-item" href={`mailto:${site.email}`}>
                <span className="contact-item__icon"><Icon name="mail" /></span>
                <span>
                  <span className="contact-item__label">{t.contact.email}</span>
                  <span className="contact-item__value">{site.email}</span>
                </span>
              </a>
            )}
            <div className="contact-item">
              <span className="contact-item__icon"><Icon name="pin" /></span>
              <span>
                <span className="contact-item__label">{t.contact.location}</span>
                <span className="contact-item__value">{site.city}, {site.region}</span>
              </span>
            </div>
          </div>
          {site.speaksSpanish && <p className="hablamos-badge" lang="es"><Icon name="chat" />{t.hablamos}</p>}
          {hasLicense() && <p className="estimate__license">{fmt(t.license, { license: site.licenseNumber })}</p>}
        </div>
        <div className="form-card">
          <p className="form-card__title">{t.form.cardTitle}</p>
          <EstimateForm lang={lang} t={{ form: t.form }} defaultType={defaultType} page={page} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Page hero (inner pages) ---------------- */
export function PageHero({ lang, title, lede, photo, icon, crumbs, actions = true }) {
  const t = getDict(lang);
  const side = photo || icon;
  return (
    <section className={`page-hero rings on-dark${side ? '' : ' page-hero--plain'}`} aria-labelledby="page-title">
      <div className="container page-hero__grid">
        <div className="page-hero__text">
          {crumbs && (
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumbs" role="list">
                {crumbs.map((c, i) => (
                  <li key={c.label}>
                    {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                    {i < crumbs.length - 1 && <Icon name="right" />}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 id="page-title">{title}</h1>
          {lede && <p className="page-hero__lede">{lede}</p>}
          {actions && (
            <div className="page-hero__actions">
              <EstimateLink lang={lang} className="btn btn--primary">
                {t.home.estimateTitle}
                <Icon name="arrow" />
              </EstimateLink>
              <CallButton lang={lang} className="btn btn--outline-light" />
            </div>
          )}
        </div>
        {photo ? (
          <div className="page-hero__media">
            <Picture id={photo} lang={lang} sizes="(max-width: 900px) 100vw, 520px" priority />
          </div>
        ) : (
          icon && (
            <div className="page-hero__emblem" aria-hidden="true">
              <Icon name={icon} />
            </div>
          )
        )}
      </div>
    </section>
  );
}
