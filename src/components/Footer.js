import Link from 'next/link';
import { site, hasLicense } from '@/config/site';
import { services } from '@/data/services';
import { getDict, fmt, localePath } from '@/i18n/dictionaries';
import Icon from './Icon';

export default function Footer({ lang, logo }) {
  const t = getDict(lang);
  const year = new Date().getFullYear();
  const other = lang === 'en' ? 'es' : 'en';
  return (
    <footer className="footer on-dark">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="footer-cta__title">{t.footer.ctaTitle}</p>
            <p>{t.footer.ctaText}</p>
          </div>
          <div className="footer-cta__actions">
            <a className="btn btn--light" href={site.phoneHref}>
              <Icon name="phone" />
              {site.phoneDisplay}
            </a>
            <Link className="btn btn--outline-light" href={localePath(lang, '/contact')}>
              {t.nav.estimate}
            </Link>
          </div>
        </div>
      </div>
      <div className="container footer__grid">
        <div>
          <Link href={localePath(lang, '/')} className="footer__logo" aria-label={`${site.name}, ${t.footer.home}`}>
            <img src={logo.src} srcSet={logo.srcSet} sizes="96px" width={logo.w} height={logo.h} alt="" loading="lazy" />
          </Link>
          <p className="footer__tagline">{t.footer.tagline}</p>
          {hasLicense() && <p style={{ marginTop: 12 }}>{fmt(t.license, { license: site.licenseNumber })}</p>}
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services">{t.footer.services}</h2>
          <ul role="list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={localePath(lang, `/${s.slug}`)}>{s[lang].name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company">{t.footer.company}</h2>
          <ul role="list">
            <li><Link href={localePath(lang, '/')}>{t.footer.home}</Link></li>
            <li><Link href={localePath(lang, '/contact')}>{t.nav.contact}</Link></li>
            <li><Link href={localePath(lang, '/privacy-policy')}>{t.footer.privacy}</Link></li>
            <li><Link href={localePath(lang, '/accessibility')}>{t.footer.accessibility}</Link></li>
            <li>
              <a href={localePath(other, '/')} hrefLang={other} lang={other}>
                {t.switchTo}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2>{t.footer.getInTouch}</h2>
          <ul role="list">
            {site.phoneHref && <li><a href={site.phoneHref}><Icon name="phone" />{site.phoneDisplay}</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`}><Icon name="mail" />{site.email}</a></li>}
            {site.instagram && (
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" />{site.instagramHandle || 'Instagram'}<span className="sr-only"> (Instagram)</span>
                </a>
              </li>
            )}
            <li className="footer__place"><Icon name="pin" />{site.city}, {site.region}</li>
          </ul>
          {site.speaksSpanish && <span className="hablamos" lang="es">{t.hablamos}</span>}
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {year} {site.name}. {t.footer.rights}</p>
        <p>
          {t.footer.credit}{' '}
          <a href="https://angelescitydigital.com" target="_blank" rel="noopener noreferrer">Angeles City Digital</a>
        </p>
      </div>
    </footer>
  );
}
