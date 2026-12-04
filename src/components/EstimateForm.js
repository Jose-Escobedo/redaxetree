'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { site } from '@/config/site';
import { projectTypes } from '@/data/services';
import { fmt, localePath } from '@/i18n/dictionaries';
import Icon from './Icon';
import { track } from './SiteEffects';

const MAX_PHOTOS = 3;
const MAX_TOTAL_BYTES = 7.5 * 1024 * 1024; // keeps the three uploads quick on a phone connection
const MAX_EDGE = 2000;
const FORM_NAME = 'estimate';
const FORM_ACTION = '/api/estimate';
const FIELD_ORDER = ['name', 'contact', 'type', 'location', 'details', 'photos'];
const blank = { name: '', phone: '', email: '', type: '', location: '', details: '' };

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = (v) => {
  const d = v.replace(/\D/g, '');
  return d.length >= 10 && d.length <= 15;
};

/** Render {phone} / {email} tokens in a message as real links. */
function withLinks(str) {
  return str.split(/(\{phone\}|\{email\})/).map((part, i) => {
    if (part === '{phone}') return <a key={i} href={site.phoneHref}>{site.phoneDisplay}</a>;
    if (part === '{email}') return <a key={i} href={`mailto:${site.email}`}>{site.email}</a>;
    return part;
  });
}

/**
 * Decode a photo into something drawable. createImageBitmap is fast but fails in some
 * Safari versions on large (24–48 MP) iPhone photos, so fall back to an <img> element,
 * which every browser decodes (and auto-rotates per EXIF).
 */
async function decodeImage(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {}
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  try {
    await img.decode();
  } catch {
    await new Promise((resolve, reject) => {
      if (img.complete && img.naturalWidth) return resolve();
      img.onload = resolve;
      img.onerror = reject;
    });
  }
  img._objectUrl = url;
  return img;
}

const TARGET_BYTES = 2.5 * 1024 * 1024; // keeps uploads well under the function's 5 MB limit

/** Downscale a photo in the browser so phone pictures upload quickly and reliably. */
async function shrink(file) {
  let src;
  try {
    src = await decodeImage(file);
    const w0 = src.naturalWidth || src.width;
    const h0 = src.naturalHeight || src.height;
    let blob = null;
    // try progressively smaller sizes until the photo is small enough
    for (const [edge, quality] of [[MAX_EDGE, 0.82], [1600, 0.78], [1280, 0.72], [1024, 0.7]]) {
      const scale = Math.min(1, edge / Math.max(w0, h0));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w0 * scale);
      canvas.height = Math.round(h0 * scale);
      canvas.getContext('2d').drawImage(src, 0, 0, canvas.width, canvas.height);
      blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', quality));
      canvas.width = canvas.height = 0; // release memory right away (matters on iOS)
      if (blob && blob.size <= TARGET_BYTES) break;
    }
    if (!blob) throw new Error('encode failed');
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch (err) {
    console.error('photo resize failed', err);
    return file; // send as-is; the server accepts JPG/PNG/WebP/HEIC up to 5 MB
  } finally {
    src?.close?.();
    if (src?._objectUrl) URL.revokeObjectURL(src._objectUrl);
  }
}

export default function EstimateForm({ lang, t, defaultType = '', page = '/' }) {
  const uid = useId().replace(/:/g, '');
  const id = (f) => `${uid}-${f}`;
  const [values, setValues] = useState({ ...blank, type: defaultType });
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [sentName, setSentName] = useState('');
  const summaryRef = useRef(null);
  const statusRef = useRef(null);
  const fileRef = useRef(null);
  const hpRef = useRef(null);

  const f = t.form;
  // The photo picker needs JavaScript (uploads go through /api/estimate-photo),
  // so it is only rendered after hydration; the no-JS form still submits everything else.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const validate = (v = values, ph = photos) => {
    const e = {};
    if (!v.name.trim()) e.name = f.errName;
    const hasPhone = v.phone.trim() !== '';
    const hasEmail = v.email.trim() !== '';
    if (!hasPhone && !hasEmail) e.contact = f.errContact;
    else if (hasEmail && !emailOk(v.email)) e.contact = f.errEmail;
    else if (hasPhone && !phoneOk(v.phone)) e.contact = f.errPhone;
    if (!v.type) e.type = f.errType;
    if (!v.location.trim()) e.location = f.errLocation;
    if (!v.details.trim()) e.details = f.errDetails;
    if (ph.length > MAX_PHOTOS) e.photos = fmt(f.errPhotosMax, { max: MAX_PHOTOS });
    else if (ph.reduce((s, p) => s + p.file.size, 0) > MAX_TOTAL_BYTES) e.photos = f.errPhotosSize;
    return e;
  };

  const set = (field) => (ev) => {
    const next = { ...values, [field]: ev.target.value };
    setValues(next);
    // once a field has an error, re-check it live so the message clears as soon as it's fixed
    const key = field === 'phone' || field === 'email' ? 'contact' : field;
    if (errors[key]) {
      const e = validate(next);
      setErrors((prev) => {
        const copy = { ...prev };
        if (e[key]) copy[key] = e[key];
        else delete copy[key];
        return copy;
      });
    }
  };

  const addPhotos = async (ev) => {
    const files = [...(ev.target.files || [])];
    ev.target.value = '';
    const errs = [];
    const room = MAX_PHOTOS - photos.length;
    if (files.length > room) errs.push(fmt(f.errPhotosMax, { max: MAX_PHOTOS }));
    const accepted = [];
    for (const file of files.slice(0, Math.max(room, 0))) {
      if (!file.type.startsWith('image/') && !/\.(heic|heif)$/i.test(file.name)) {
        errs.push(fmt(f.errPhotoType, { name: file.name }));
        continue;
      }
      const small = await shrink(file);
      accepted.push({ file: small, name: file.name, url: URL.createObjectURL(small) });
    }
    const next = [...photos, ...accepted];
    setPhotos(next);
    const sizeErr = next.reduce((s, p) => s + p.file.size, 0) > MAX_TOTAL_BYTES ? f.errPhotosSize : null;
    setErrors((prev) => {
      const copy = { ...prev };
      if (errs[0] || sizeErr) copy.photos = errs[0] || sizeErr;
      else delete copy.photos;
      return copy;
    });
  };

  const removePhoto = (i) => {
    URL.revokeObjectURL(photos[i].url);
    const next = photos.filter((_, j) => j !== i);
    setPhotos(next);
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.photos;
      return copy;
    });
    fileRef.current?.focus();
  };

  const typeLabel = (v) => projectTypes.find((p) => p.value === v)?.en || v;

  async function send() {
    const payload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      service: typeLabel(values.type),
      location: values.location.trim(),
      details: values.details.trim(),
      language: lang === 'es' ? 'Spanish' : 'English',
      page,
    };
    // Photos are stored privately by api/estimate-photo.js (Vercel Blob) and sent as links on the
    // site's own domain, so they open from any email client. A failed upload never blocks the request.
    const photoLinks = await Promise.all(
      photos.map(async (p) => {
        try {
          const r = await fetch('/api/estimate-photo', { method: 'POST', body: p.file });
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return (await r.json()).url;
        } catch (err) {
          console.error('photo upload failed', err);
          // include enough detail in the email to diagnose any future failure
          const kb = Math.round(p.file.size / 1024);
          return `(photo "${p.name}" failed to upload: ${err?.message || 'error'}, ${kb} KB, ${p.file.type || 'unknown type'})`;
        }
      })
    );
    // api/estimate.js validates the request and emails it to the business.
    const res = await fetch(FORM_ACTION, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        'bot-field': hpRef.current?.value || '',
        photos: photoLinks.length ? photoLinks.join('\n') : 'none',
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  }

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    setStatus('sending');
    try {
      await send();
      track('generate_lead', { form: FORM_NAME, service: values.type, language: lang });
      setSentName(values.name.trim().split(' ')[0]);
      setValues({ ...blank, type: defaultType });
      photos.forEach((p) => URL.revokeObjectURL(p.url));
      setPhotos([]);
      setStatus('success');
    } catch (err) {
      console.error('estimate form failed', err);
      setStatus('error');
    }
  };

  // Move focus to the result message once it has rendered.
  useEffect(() => {
    if (status === 'success' || status === 'error') statusRef.current?.focus();
  }, [status]);

  const describedBy = (field, hint) => [hint && id(`${field}-hint`), errors[field] && id(`${field}-error`)].filter(Boolean).join(' ') || undefined;
  const ErrorText = ({ field }) =>
    errors[field] ? (
      <p className="field__error" id={id(`${field}-error`)}>
        <Icon name="alert" />
        {errors[field]}
      </p>
    ) : null;
  const firstInputFor = { name: 'name', contact: 'phone', type: 'type', location: 'location', details: 'details', photos: 'photos' };

  if (status === 'success') {
    return (
      <div className="form-status form-status--success" ref={statusRef} tabIndex={-1} role="status">
        <h3>{fmt(f.successTitle, { name: sentName })}</h3>
        <p>{withLinks(f.successText)}</p>
        <button type="button" className="btn btn--outline" onClick={() => setStatus('idle')}>
          {f.sendAnother}
        </button>
      </div>
    );
  }

  const errorKeys = FIELD_ORDER.filter((k) => errors[k]);

  return (
    <form
      name={FORM_NAME}
      noValidate
      onSubmit={onSubmit}
      // without JavaScript the browser posts the fields here directly and gets a thank-you page
      method="POST"
      action={FORM_ACTION}
    >
      <input type="hidden" name="language" value={lang === 'es' ? 'Spanish' : 'English'} />
      <input type="hidden" name="page" value={page} />
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty <input ref={hpRef} name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === 'error' && (
        <div className="form-status form-status--error" ref={statusRef} tabIndex={-1} role="alert">
          <h3>{f.failTitle}</h3>
          <p>{withLinks(f.failText)}</p>
        </div>
      )}

      {showSummary && errorKeys.length > 0 && (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby={id('summary-title')}>
          <h3 id={id('summary-title')}>{f.errorsTitle}</h3>
          <ul>
            {errorKeys.map((k) => (
              <li key={k}>
                <a
                  href={`#${id(firstInputFor[k])}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(id(firstInputFor[k]))?.focus();
                  }}
                >
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <div className="field field--full">
          <label htmlFor={id('name')}>{f.name}</label>
          <input
            id={id('name')} name="name" className="input" type="text" autoComplete="name" required aria-required="true"
            aria-invalid={!!errors.name} aria-describedby={describedBy('name')} value={values.name} onChange={set('name')}
          />
          <ErrorText field="name" />
        </div>

        <fieldset className="contact-pair" aria-describedby={describedBy('contact', true)}>
          <legend className="field">
            <span style={{ fontWeight: 650 }}>{f.phone} / {f.email}</span>
          </legend>
          <p className="field__hint" id={id('contact-hint')}>{f.contactHint}</p>
          <div className="contact-pair__grid">
            <div className="field">
              <label htmlFor={id('phone')}>{f.phone}</label>
              <input
                id={id('phone')} name="phone" className="input" type="tel" inputMode="tel" autoComplete="tel"
                aria-invalid={!!errors.contact} aria-describedby={describedBy('contact')} value={values.phone} onChange={set('phone')}
              />
            </div>
            <div className="field">
              <label htmlFor={id('email')}>{f.email}</label>
              <input
                id={id('email')} name="email" className="input" type="email" inputMode="email" autoComplete="email" spellCheck={false}
                aria-invalid={!!errors.contact} aria-describedby={describedBy('contact')} value={values.email} onChange={set('email')}
              />
            </div>
          </div>
          <div style={{ marginTop: 8 }}><ErrorText field="contact" /></div>
        </fieldset>

        <div className="field">
          <label htmlFor={id('type')}>{f.projectType}</label>
          <select
            id={id('type')} name="service" className="input" required aria-required="true"
            aria-invalid={!!errors.type} aria-describedby={describedBy('type')} value={values.type} onChange={set('type')}
          >
            <option value="">{f.choose}</option>
            {projectTypes.map((p) => (
              <option key={p.value} value={p.value}>{p[lang]}</option>
            ))}
          </select>
          <ErrorText field="type" />
        </div>

        <div className="field">
          <label htmlFor={id('location')}>{f.location}</label>
          <input
            id={id('location')} name="location" className="input" type="text" autoComplete="address-level2" required aria-required="true"
            aria-invalid={!!errors.location} aria-describedby={describedBy('location')} value={values.location} onChange={set('location')}
          />
          <ErrorText field="location" />
        </div>

        <div className="field field--full">
          <label htmlFor={id('details')}>{f.details}</label>
          <textarea
            id={id('details')} name="details" className="input" rows={5} required aria-required="true" placeholder={f.detailsPlaceholder}
            aria-invalid={!!errors.details} aria-describedby={describedBy('details')} value={values.details} onChange={set('details')}
          />
          <ErrorText field="details" />
        </div>

        {mounted && (
          <div className="field field--full">
            <span style={{ fontWeight: 650 }} id={id('photos-label')}>{f.photos}</span>
            <p className="field__hint" id={id('photos-hint')}>{fmt(f.photosHint, { max: MAX_PHOTOS })}</p>
            <div className="photo-drop">
              <input
                ref={fileRef} id={id('photos')} type="file" accept="image/*" multiple
                aria-labelledby={`${id('photos-label')} ${id('photos-btn')}`} aria-describedby={describedBy('photos', true)}
                onChange={addPhotos} disabled={photos.length >= MAX_PHOTOS}
              />
              <label htmlFor={id('photos')} id={id('photos-btn')} className="btn btn--outline btn--sm" aria-hidden="true">
                <Icon name="camera" />
                {f.addPhotos}
              </label>
              {photos.length > 0 && (
                <ul className="photo-list" role="list">
                  {photos.map((p, i) => (
                    <li key={p.url} className="photo-chip">
                      <img src={p.url} alt="" width="40" height="40" />
                      <span>{p.name.length > 22 ? `${p.name.slice(0, 19)}…` : p.name}</span>
                      <button type="button" onClick={() => removePhoto(i)} aria-label={fmt(f.removePhoto, { name: p.name })}>
                        <Icon name="close" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <ErrorText field="photos" />
          </div>
        )}
      </div>

      <div className="form-foot">
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
          {status === 'sending' ? f.sending : f.submit}
          {status !== 'sending' && <Icon name="arrow" />}
        </button>
        <p>
          {f.privacy} <a href={localePath(lang, '/privacy-policy')}>{f.privacyLink}</a>
        </p>
      </div>
    </form>
  );
}
