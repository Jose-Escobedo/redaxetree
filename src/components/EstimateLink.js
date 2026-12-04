'use client';

import { localePath } from '@/i18n/dictionaries';

/**
 * "Request an Estimate" link. Without JS it goes to the contact page.
 * With JS, if the current page has the estimate form, it scrolls there and
 * moves focus to the form heading instead of leaving the page.
 */
export function goToEstimate(e) {
  const target = document.getElementById('estimate');
  if (!target) return false;
  e?.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  const heading = document.getElementById('estimate-title');
  if (heading) heading.focus({ preventScroll: true });
  history.replaceState(null, '', '#estimate');
  return true;
}

export default function EstimateLink({ lang, className = 'btn btn--primary', children, onNavigate }) {
  return (
    <a
      className={className}
      href={`${localePath(lang, '/contact')}`}
      onClick={(e) => {
        onNavigate?.();
        goToEstimate(e);
      }}
    >
      {children}
    </a>
  );
}
