import { site } from '@/config/site';
import { getDict, fmt } from '@/i18n/dictionaries';
import Icon, { Star } from './Icon';

export function Stars({ n = 5, lang }) {
  const t = getDict(lang);
  return (
    <div className="stars" role="img" aria-label={fmt(t.stars, { n })}>
      {Array.from({ length: n }, (_, i) => (
        <Star key={i} />
      ))}
    </div>
  );
}

/** Marked placeholder for content still to be collected (see CHECKLIST.md). */
export function Placeholder({ lang, children }) {
  if (!site.showPlaceholders) return null;
  const t = getDict(lang);
  return (
    <p className="placeholder">
      <strong>{t.placeholder}</strong>
      {children}
    </p>
  );
}

/** Pick the placeholder text for the current language. */
export const pl = (lang, en, es) => (lang === 'es' ? es : en);

export function SectionHead({ eyebrow, title, intro, center, id, as: Tag = 'h2' }) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="h2" id={id}>
        {title}
      </Tag>
      {intro && <p className="lede" style={center ? { marginInline: 'auto' } : undefined}>{intro}</p>}
    </div>
  );
}

export function CallButton({ lang, className = 'btn btn--outline', label }) {
  const t = getDict(lang);
  if (!site.phoneHref) return null;
  return (
    <a className={className} href={site.phoneHref}>
      <Icon name="phone" />
      {label || fmt(t.home.callCta, { phone: site.phoneDisplay })}
    </a>
  );
}
