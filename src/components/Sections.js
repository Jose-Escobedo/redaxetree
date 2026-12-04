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

/* ---------------- Home hero ---------------- */
export function Hero({ lang }) {
  const t = getDict(lang);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Picture id="removal-pine-climber" lang={lang} sizes="100vw" priority />
      </div>
      <div className="container hero__content">
        <div className="hero__inner">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1 id="hero-title">{t.home.h1}</h1>
          <p className="hero__lede">{t.home.lede}</p>
          <div className="hero__actions">
            <EstimateLink lang={lang} className="btn btn--primary">
              {t.home.estimateTitle}
              <Icon name="arrow" />
            </EstimateLink>
            <CallButton lang={lang} className="btn btn--outline-light" />
          </div>
          <ul className="hero__facts" role="list">
            <li><Icon name="check" />{t.home.freeEstimates}</li>
            <li><Icon name="check" />{t.home.resCom}</li>
            {site.yearsInBusiness && <li><Icon name="check" />{site.yearsInBusiness} {t.home.teamYears.toLowerCase()}</li>}
            {site.speaksSpanish && <li lang="es"><Icon name="chat" />{t.hablamos}</li>}
            <li><Icon name="pin" />{t.home.areaBig} {t.home.areaBigSub}</li>
            {hasLicense() && <li><Icon name="check" />{fmt(t.license, { license: site.licenseNumber })}</li>}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services index ---------------- */
export function ServicesIndex({ lang }) {
  const t = getDict(lang);
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container services">
        <div className="services__intro" data-reveal>
          <p className="eyebrow">{t.home.servicesEyebrow}</p>
          <h2 className="h2" id="services-title">{t.home.servicesTitle}</h2>
          <p className="lede">{t.home.servicesIntro}</p>
          <EstimateLink lang={lang} className="btn btn--dark">{t.home.estimateTitle}</EstimateLink>
        </div>
        <ul className="service-list" role="list">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal>
              <Link className="service-row" href={localePath(lang, `/${s.slug}`)}>
                <span className="service-row__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {s.card ? (
                  <Picture id={s.card} lang={lang} alt="" sizes="132px" className="service-row__thumb" />
                ) : (
                  <span className="service-row__thumb service-row__thumb--empty"><Icon name={s.icon} /></span>
                )}
                <span>
                  <span className="service-row__name">{s[lang].name}</span>
                  <span className="service-row__desc">{s[lang].card}</span>
                </span>
                <Icon name="arrow" className="service-row__arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process({ lang }) {
  const t = getDict(lang);
  return (
    <section className="section section--stone" id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} id="process-title" />
        <ol className="steps" role="list">
          {t.home.process.map((s, i) => (
            <li className="step" key={s.title} data-reveal>
              <p className="step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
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
export function Team({ lang }) {
  const t = getDict(lang);
  const hasMeta = site.owner || site.yearsInBusiness;
  return (
    <section className="section section--white" id="about" aria-labelledby="about-title">
      <div className="container split">
        <figure className="split__media" data-reveal>
          <Picture id="removal-trunk-sections" lang={lang} sizes="(max-width: 860px) 100vw, 600px" />
          <figcaption>{t.home.teamPhotoCaption}</figcaption>
        </figure>
        <div className="split__text" data-reveal>
          <p className="eyebrow">{t.home.teamEyebrow}</p>
          <h2 className="h2" id="about-title">{t.home.teamTitle}</h2>
          <p className="lede">{t.home.teamText[0]}</p>
          {t.home.teamText.slice(1).map((p) => (
            <p key={p} className="split__more">{p}</p>
          ))}
          <ul className="values" role="list">
            {t.home.values.map((v) => (
              <li key={v.title}>
                <Icon name="check" />
                <span>
                  <strong>{v.title}</strong>
                  {v.text}
                </span>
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
    <section className="section section--ink on-dark" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHead eyebrow={t.home.reviewsEyebrow} title={t.home.reviewsTitle} id="reviews-title" />
        {reviews.length ? (
          <ul className="reviews" role="list">
            {reviews.map((r) => (
              <li key={r.name} data-reveal>
                <figure className="review">
                  <Stars n={r.rating} lang={lang} />
                  <blockquote lang={r.lang || 'en'}>
                    <p>“{r.text}”</p>
                  </blockquote>
                  <figcaption>{r.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder lang={lang}>
            {pl(
              lang,
              'Real customer reviews, copied word for word from Google or Yelp, go in src/data/reviews.js. This section stays hidden until there is at least one.',
              'Reseñas reales de clientes, copiadas tal cual de Google o Yelp, van en src/data/reviews.js. Esta sección queda oculta hasta que haya al menos una.'
            )}
          </Placeholder>
        )}
        {site.reviewsUrl && reviews.length > 0 && (
          <p className="reviews__more">
            <a className="btn btn--outline-light" href={site.reviewsUrl} target="_blank" rel="noopener noreferrer">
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
    <section className="section" id="area" aria-labelledby="area-title">
      <div className="container area">
        <p className="area__big" aria-hidden="true" data-reveal>
          {t.home.areaBig}
          <span>{t.home.areaBigSub}</span>
        </p>
        <div className="area__text" data-reveal>
          <p className="eyebrow">{t.home.areaEyebrow}</p>
          <h2 className="h2" id="area-title">{t.home.areaTitle}</h2>
          <p className="lede">{t.home.areaText}</p>
          <ul className="city-list" role="list">
            {site.serviceCities.map((c) => (
              <li key={c.en}><Icon name="pin" />{c[lang]}</li>
            ))}
          </ul>
          <p className="area__more">{t.home.areaMore}</p>
          <div className="area__actions">
            <CallButton lang={lang} className="btn btn--dark" />
          </div>
        </div>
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
      <div className="container">
        <SectionHead eyebrow={t.home.faqEyebrow} title={t.home.faqTitle} id="faq-title" center />
        <div className="faq" data-reveal>
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Icon name="plus" />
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
    <section className="section section--ink on-dark" id="estimate" aria-labelledby="estimate-title">
      <div className="container estimate">
        <div className="estimate__aside">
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
export function PageHero({ lang, title, lede, photo, crumbs, actions = true }) {
  const t = getDict(lang);
  return (
    <section className={`page-hero on-dark${photo ? '' : ' page-hero--plain page-hero__pattern'}`} aria-labelledby="page-title">
      <div className="container page-hero__grid">
        <div className="page-hero__text">
          {crumbs && (
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumbs" role="list">
                {crumbs.map((c, i) => (
                  <li key={c.label}>
                    {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                    {i < crumbs.length - 1 && <span aria-hidden="true"> /</span>}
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
        {photo && (
          <div className="page-hero__media">
            <Picture id={photo} lang={lang} sizes="(max-width: 860px) 100vw, 50vw" priority />
          </div>
        )}
      </div>
    </section>
  );
}
