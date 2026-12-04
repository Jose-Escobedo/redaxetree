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

  // Compact header once the page is scrolled.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const base = home === '/' ? '' : home;
  const sectionLinks = [
    { href: `${base}/#work`, label: t.nav.work },
    hasReviews && { href: `${base}/#reviews`, label: t.nav.reviews },
    { href: `${base}/#faq`, label: t.nav.faq },
  ].filter(Boolean);
  const menuLinks = [
    { href: `${base}/#work`, label: t.nav.work, icon: 'camera' },
    { href: `${base}/#about`, label: t.nav.about, icon: 'users' },
    hasReviews && { href: `${base}/#reviews`, label: t.nav.reviews, icon: 'star' },
    { href: `${base}/#faq`, label: t.nav.faq, icon: 'chat' },
  ].filter(Boolean);
  const contactHref = localePath(lang, '/contact');
  const rememberLang = () => {
    try {
      localStorage.setItem(LANG_KEY, otherLang);
    } catch {}
  };
  const closeMenu = () => menuRef.current?.close();
  const license = hasLicense() ? fmt(t.license, { license: site.licenseNumber }) : null;

  return (
    <>
      <header className={`header on-dark${scrolled ? ' header--scrolled' : ''}`}>
        <div className="container header__inner">
          <Link href={home} className="header__logo" aria-label={`${site.name}, ${t.footer.home}`}>
            <span className="header__badge">
              <img src={logo.src} srcSet={logo.srcSet} sizes="96px" width={logo.w} height={logo.h} alt="" />
            </span>
            <span className="header__name" aria-hidden="true">
              Red Axe<small>Tree Services</small>
            </span>
          </Link>

          <nav className="nav" aria-label={t.nav.mainNav}>
            <div className="nav__item" ref={servicesRef}>
              <button
                ref={triggerRef}
                type="button"
                className="nav__link nav__trigger"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((v) => !v)}
              >
                {t.nav.services}
                <Icon name="chevron" />
              </button>
              <div className="nav__menu" id="services-menu" hidden={!servicesOpen}>
                <ul className="nav__menu-grid" role="list">
                  {services.map((s) => {
                    const href = localePath(lang, `/${s.slug}`);
                    return (
                      <li key={s.slug}>
                        <Link href={href} className="nav__service" aria-current={isCurrent(href) ? 'page' : undefined}>
                          <span className="nav__service-icon"><Icon name={s.icon} /></span>
                          <span>
                            <span className="nav__service-name">{s[lang].name}</span>
                            <span className="nav__service-desc">{s[lang].card}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="nav__menu-foot">
                  <span>{t.home.servicesHelp}</span>
                  <a href={site.phoneHref}>
                    <Icon name="phone" />
                    {site.phoneDisplay}
                  </a>
                </div>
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

          <div className="header__actions">
            <a className="header__phone" href={site.phoneHref}>
              <span className="header__phone-icon"><Icon name="phone" /></span>
              <span className="header__phone-text">
                <small>{t.home.freeEstimates}</small>
                {site.phoneDisplay}
              </span>
            </a>

            <a className="lang-toggle" href={otherHref} hrefLang={otherLang} lang={otherLang} onClick={rememberLang}>
              <Icon name="globe" />
              <span aria-hidden="true">{t.switchToShort}</span>
              <span className="sr-only">{t.switchLabel}</span>
            </a>

            <EstimateLink lang={lang} className="btn btn--primary btn--sm header__cta">
              {t.nav.estimate}
            </EstimateLink>

            <a className="call-btn" href={site.phoneHref} aria-label={`${t.nav.call} ${site.phoneDisplay}`}>
              <Icon name="phone" />
            </a>

            <button type="button" className="menu-btn" aria-haspopup="dialog" aria-label={t.nav.openMenu} onClick={() => menuRef.current?.showModal()}>
              <span className="menu-btn__bars" aria-hidden="true"><span /><span /><span /></span>
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} className="mobile-menu rings on-dark" aria-label={t.nav.menu}>
        <div className="mobile-menu__top">
          <Link href={home} className="mobile-menu__brand" onClick={closeMenu} aria-label={`${site.name}, ${t.footer.home}`}>
            <img src={logo.src} srcSet={logo.srcSet} sizes="56px" width={logo.w} height={logo.h} alt="" loading="lazy" />
            <span aria-hidden="true">
              Red Axe<small>Tree Services</small>
            </span>
          </Link>
          <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label={t.nav.closeMenu}>
            <Icon name="close" />
          </button>
        </div>

        <div className="mobile-menu__body">
          <p className="mobile-menu__label">{t.nav.services}</p>
          <ul className="mobile-menu__services" role="list">
            {services.map((s, i) => {
              const href = localePath(lang, `/${s.slug}`);
              return (
                <li key={s.slug} style={{ '--i': i }}>
                  <Link href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={closeMenu}>
                    <span className="mobile-menu__service-icon"><Icon name={s.icon} /></span>
                    {s[lang].name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="mobile-menu__links" role="list">
            {menuLinks.map((l, i) => (
              <li key={l.href} style={{ '--i': i + services.length }}>
                <a href={l.href} onClick={closeMenu}>
                  <Icon name={l.icon} />
                  {l.label}
                  <Icon name="right" className="mobile-menu__chev" />
                </a>
              </li>
            ))}
            <li style={{ '--i': menuLinks.length + services.length }}>
              <Link href={contactHref} onClick={closeMenu} aria-current={isCurrent(contactHref) ? 'page' : undefined}>
                <Icon name="mail" />
                {t.nav.contact}
                <Icon name="right" className="mobile-menu__chev" />
              </Link>
            </li>
          </ul>

          <a className="mobile-menu__lang" href={otherHref} hrefLang={otherLang} lang={otherLang} onClick={rememberLang}>
            <Icon name="globe" />
            {t.switchTo}
          </a>
        </div>

        <div className="mobile-menu__foot">
          <div className="mobile-menu__actions">
            <a className="btn btn--outline-light" href={site.phoneHref}>
              <Icon name="phone" />
              {t.nav.call}
            </a>
            <EstimateLink lang={lang} className="btn btn--primary" onNavigate={closeMenu}>
              {t.nav.estimate}
            </EstimateLink>
          </div>
          <p className="mobile-menu__meta">
            {site.speaksSpanish && <span lang="es">{t.hablamos}</span>}
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            {license && <span>{license}</span>}
          </p>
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
