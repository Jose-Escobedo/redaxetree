'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site, hasLicense } from '@/config/site';
import { services } from '@/data/services';
import { fmt, localePath, switchPath } from '@/i18n/dictionaries';
import EstimateLink from './EstimateLink';
import Icon from './Icon';

const LANG_KEY = 'ra-lang';

export default function Header({ lang, t, logo, hasReviews }) {
  const pathname = usePathname() || '/';
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const home = localePath(lang, '/');
  const otherLang = lang === 'en' ? 'es' : 'en';
  const otherHref = switchPath(pathname);
  const isCurrent = (href) => (pathname.replace(/\/$/, '') || '/') === href;

  // Remember an explicit language choice; on a fresh visit, honour it.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      const sameSite = document.referrer && new URL(document.referrer).origin === location.origin;
      if (saved && saved !== lang && !sameSite) location.replace(switchPath(location.pathname) + location.hash);
    } catch {}
  }, [lang]);

  // Sticky mobile CTA: hidden while the page's own hero buttons or the estimate form are on screen.
  const [stickyVisible, setStickyVisible] = useState(true);
  useEffect(() => {
    const targets = [...document.querySelectorAll('.hero__actions, .page-hero__actions, #estimate')];
    if (!targets.length || !('IntersectionObserver' in window)) return setStickyVisible(true);
    const inView = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
      setStickyVisible(inView.size === 0);
    });
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Close menus on navigation.
  useEffect(() => {
    setServicesOpen(false);
    if (menuRef.current?.open) menuRef.current.close();
  }, [pathname]);

  // Desktop services dropdown: close on outside click / Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e) => {
      if (!servicesRef.current?.contains(e.target)) setServicesOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  const base = home === '/' ? '' : home;
  const sectionLinks = [
    { href: `${base}/#work`, label: t.nav.work },
    { href: `${base}/#about`, label: t.nav.about },
    hasReviews && { href: `${base}/#reviews`, label: t.nav.reviews },
    { href: `${base}/#faq`, label: t.nav.faq },
  ].filter(Boolean);
  const contactHref = localePath(lang, '/contact');
  const rememberLang = () => {
    try {
      localStorage.setItem(LANG_KEY, otherLang);
    } catch {}
  };
  const license = hasLicense() ? fmt(t.license, { license: site.licenseNumber }) : null;
  const hablamos = site.speaksSpanish ? (
    <span className="hablamos" lang="es">
      {t.hablamos}
    </span>
  ) : null;

  return (
    <>
      <div className="topbar on-dark">
        <div className="container topbar__inner">
          <div className="topbar__left">
            {hablamos}
            {license && <span className="topbar__license">{license}</span>}
          </div>
          <a className="topbar__phone" href={site.phoneHref}>
            <Icon name="phone" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container header__inner">
          <Link href={home} className="header__logo" aria-label={`${site.name}, ${t.footer.home}`}>
            <img src={logo.src} srcSet={logo.srcSet} sizes="64px" width={logo.w} height={logo.h} alt="" />
            <span className="header__name" aria-hidden="true">
              Red Axe<small>Tree Services</small>
            </span>
          </Link>

          <nav className="nav" aria-label={t.nav.mainNav}>
            <div className="nav__item" ref={servicesRef}>
              <button
                ref={triggerRef}
                type="button"
                className="nav__trigger"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((v) => !v)}
              >
                {t.nav.services}
                <Icon name="chevron" />
              </button>
              <div className="nav__menu" id="services-menu" hidden={!servicesOpen}>
                {services.map((s) => {
                  const href = localePath(lang, `/${s.slug}`);
                  return (
                    <Link key={s.slug} href={href} aria-current={isCurrent(href) ? 'page' : undefined}>
                      {s[lang].name}
                    </Link>
                  );
                })}
              </div>
            </div>
            {sectionLinks.map((l) => (
              <a key={l.href} className="nav__link" href={l.href}>
                {l.label}
              </a>
            ))}
            <Link className="nav__link" href={contactHref} aria-current={isCurrent(contactHref) ? 'page' : undefined}>
              {t.nav.contact}
            </Link>
          </nav>

          <a className="lang-toggle" href={otherHref} hrefLang={otherLang} lang={otherLang} onClick={rememberLang}>
            <span aria-hidden="true">{t.switchToShort}</span>
            <span className="sr-only">{t.switchLabel}</span>
          </a>

          <EstimateLink lang={lang} className="btn btn--primary btn--sm header__cta">
            {t.nav.estimate}
          </EstimateLink>

          <button type="button" className="menu-btn" aria-haspopup="dialog" onClick={() => menuRef.current?.showModal()}>
            <Icon name="menu" />
            {t.nav.menu}
          </button>
        </div>
      </header>

      <dialog ref={menuRef} className="mobile-menu on-dark" aria-label={t.nav.menu}>
        <div className="mobile-menu__top">
          <img src={logo.src} width={logo.w} height={logo.h} alt="" loading="lazy" />
          <button type="button" className="mobile-menu__close" onClick={() => menuRef.current?.close()}>
            <Icon name="close" />
            {t.nav.closeMenu}
          </button>
        </div>
        <div className="mobile-menu__body">
          <p className="mobile-menu__label">{t.nav.services}</p>
          <ul className="mobile-menu__list" role="list">
            {services.map((s) => {
              const href = localePath(lang, `/${s.slug}`);
              return (
                <li key={s.slug}>
                  <Link href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={() => menuRef.current?.close()}>
                    {s[lang].name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mobile-menu__list" role="list">
            {sectionLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => menuRef.current?.close()}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link href={contactHref} onClick={() => menuRef.current?.close()}>
                {t.nav.contact}
              </Link>
            </li>
            <li>
              <a href={otherHref} hrefLang={otherLang} lang={otherLang} onClick={rememberLang}>
                {t.switchTo}
              </a>
            </li>
          </ul>
          <div className="mobile-menu__actions">
            <EstimateLink lang={lang} className="btn btn--primary btn--block" onNavigate={() => menuRef.current?.close()}>
              {t.nav.estimate}
            </EstimateLink>
            <a className="btn btn--outline-light btn--block" href={site.phoneHref}>
              <Icon name="phone" />
              {site.phoneDisplay}
            </a>
          </div>
          {hablamos}
          {license && <p style={{ marginTop: 8, color: 'var(--muted-dark)' }}>{license}</p>}
        </div>
      </dialog>

      <div className="sticky-cta" data-hidden={stickyVisible ? undefined : 'true'} inert={stickyVisible ? undefined : true}>
        <a className="btn btn--outline-light" href={site.phoneHref}>
          <Icon name="phone" />
          {t.nav.call}
        </a>
        <EstimateLink lang={lang} className="btn btn--primary">
          {t.nav.estimate}
        </EstimateLink>
      </div>
    </>
  );
}
