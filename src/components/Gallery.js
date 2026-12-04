'use client';

import { useEffect, useRef, useState } from 'react';
import { fmt } from '@/i18n/dictionaries';
import Icon from './Icon';

// Renditions follow scripts/build-images.mjs naming: /img/<id>-<width>.<hash>.<ext>
const srcset = (item, ext) => item.widths.map((w) => `/img/${item.id}-${w}.${item.hash}.${ext} ${w}w`).join(', ');
const fallback = (item) => `/img/${item.id}-${item.widths.find((w) => w >= 800) || item.widths.at(-1)}.${item.hash}.jpg`;

function Pic({ item, sizes, lazy = true }) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(item, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(item, 'webp')} sizes={sizes} />
      <img
        src={fallback(item)}
        srcSet={srcset(item, 'jpg')}
        sizes={sizes}
        width={item.w}
        height={item.h}
        alt={item.alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        style={{ backgroundColor: item.color }}
      />
    </picture>
  );
}

/**
 * A horizontal, swipeable strip of job photos (works with 1 photo or 50), plus a lightbox.
 * items: [{ id, categoryLabel, alt, w, h, color, hash, widths }]
 * showTags: label each photo with its service (off on service pages, where they're all the same)
 */
export default function Gallery({ items, t, showTags = true }) {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: true });
  const dialogRef = useRef(null);
  const stripRef = useRef(null);
  const current = items[index];

  // Show the arrow buttons only when there is something to scroll to.
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollBy = (dir) => {
    const el = stripRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  const open = (i) => {
    setIndex(i);
    setIsOpen(true);
    dialogRef.current?.showModal();
  };
  const step = (d) => setIndex((i) => (i + d + items.length) % items.length);
  const scrollable = !(edges.start && edges.end);

  return (
    <div className="strip-wrap">
      {scrollable && (
        <div className="strip-nav">
          <button type="button" className="round-btn" onClick={() => scrollBy(-1)} disabled={edges.start} aria-label={t.scrollPrev}>
            <Icon name="left" />
          </button>
          <button type="button" className="round-btn" onClick={() => scrollBy(1)} disabled={edges.end} aria-label={t.scrollNext}>
            <Icon name="right" />
          </button>
        </div>
      )}

      <ul className="strip" role="list" ref={stripRef}>
        {items.map((item, i) => (
          <li key={item.id} className="strip__item" style={{ aspectRatio: `${item.w} / ${item.h}` }}>
            <button type="button" className="strip__btn" onClick={() => open(i)} aria-haspopup="dialog">
              <Pic item={item} sizes="(max-width: 600px) 80vw, 440px" />
              {showTags && item.categoryLabel && <span className="strip__tag">{item.categoryLabel}</span>}
              <span className="sr-only">{t.open}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox on-dark"
        aria-label={t.dialogLabel}
        onClose={() => setIsOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        <div className="lightbox__bar">
          <p className="lightbox__count" aria-live="polite">
            {current && fmt(t.counter, { i: index + 1, n: items.length })}
          </p>
          <button type="button" className="icon-btn" onClick={() => dialogRef.current?.close()} autoFocus>
            <Icon name="close" />
            {t.close}
          </button>
        </div>
        {/* only render (and download) the large photo while the viewer is open */}
        <div className="lightbox__stage">{isOpen && current && <Pic key={current.id} item={current} sizes="100vw" lazy={false} />}</div>
        <div>
          {current && <p className="lightbox__caption">{current.alt}</p>}
          {items.length > 1 && (
            <div className="lightbox__nav">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label={t.prev}>
                <Icon name="left" />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label={t.next}>
                <Icon name="right" />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
