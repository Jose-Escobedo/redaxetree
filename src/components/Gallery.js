'use client';

import { useMemo, useRef, useState } from 'react';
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
 * items: [{ id, category, categoryLabel, alt, w, h, color, src, sources }]
 * categories: [{ value, label }] (omit to hide filters)
 */
export default function Gallery({ items, categories, t, initial = 12 }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const listRef = useRef(null);

  const filtered = useMemo(() => (filter === 'all' ? items : items.filter((i) => i.category === filter)), [items, filter]);
  const visible = expanded ? filtered : filtered.slice(0, initial);
  const current = filtered[index];

  const open = (i) => {
    setIndex(i);
    setIsOpen(true);
    dialogRef.current?.showModal();
  };
  const step = (d) => setIndex((i) => (i + d + filtered.length) % filtered.length);

  const showMore = () => {
    const firstNew = visible.length;
    setExpanded(true);
    requestAnimationFrame(() => listRef.current?.querySelectorAll('button')[firstNew]?.focus());
  };

  return (
    <>
      {categories && (
        <div className="filters" role="group" aria-label={t.filterLabel}>
          {[{ value: 'all', label: t.all }, ...categories].map((c) => (
            <button
              key={c.value}
              type="button"
              className="filter"
              aria-pressed={filter === c.value}
              onClick={() => {
                setFilter(c.value);
                setExpanded(false);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <ul className="gallery" role="list" ref={listRef}>
        {visible.map((item, i) => (
          <li key={item.id} className="gallery__item">
            <button type="button" className="gallery__btn" onClick={() => open(i)} aria-haspopup="dialog">
              <Pic item={item} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 50vw, 400px" />
              {categories && filter === 'all' && <span className="gallery__tag">{item.categoryLabel}</span>}
            </button>
          </li>
        ))}
      </ul>

      {!expanded && filtered.length > initial && (
        <div className="gallery__more">
          <button type="button" className="btn btn--outline" onClick={showMore}>
            {t.showMore} ({filtered.length - initial})
          </button>
        </div>
      )}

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
            {current && fmt(t.counter, { i: index + 1, n: filtered.length })}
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
          {filtered.length > 1 && (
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
    </>
  );
}
