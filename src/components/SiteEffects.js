'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export const track = (name, params = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params);
};

/** Scroll-reveal for [data-reveal] + analytics for tap-to-call. */
export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]:not(.is-visible)')];
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="tel:"]');
      if (a) track('click_to_call', { link_url: a.getAttribute('href'), page_path: location.pathname });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
