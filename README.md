# redaxetreeservices.com

Marketing site for Red Axe Tree Services (Los Angeles). It's a Next.js static export plus three small Vercel Functions for the estimate form, hosted on Vercel. English is served at `/` and Spanish at `/es`.

## Commands

```bash
npm install
npm run dev       # http://localhost:3004 (builds images first)
npm run build     # images + static export to ./out
npm run preview   # serve ./out on http://localhost:5051
```

## Where things live

| What | File |
|---|---|
| Phone, email, **license number**, cities, GA ID, form provider, placeholders on/off | `src/config/site.js` |
| All interface text (EN + ES) | `src/i18n/dictionaries.js` |
| Services (copy, photos, icon, SEO text) | `src/data/services.js` |
| Reviews (verbatim; the section is hidden while the list is empty) | `src/data/reviews.js` |
| Photo catalog: alt text, category, published or not | `src/data/photos.json` |
| Untouched original photos and the logo | `assets/originals/` |
| Page sections | `src/components/Sections.js` |
| Design system (tokens, contrast notes, components) | `src/styles/globals.css` |
| Routes | `src/app/(en)/…` and `src/app/(es)/es/…` (shared views in `src/views/`) |
| What's still missing from the client | `CHECKLIST.md` |

Anything left empty in `site.js` (`''` or `null`) is hidden on the site: license, Instagram, owner, years in business, reviews link, GA. Marked placeholder boxes show where content is missing when `showPlaceholders` is `true` (it is `false` for the live site; turn it on locally to review).

## Photos

`scripts/build-images.mjs` turns `assets/originals/*` into AVIF, WebP and JPEG renditions at 320–1600px (2400px for photos marked `large`). Each file gets a content-hashed name (`public/img/<id>-<w>.<hash>.<ext>`) and metadata is stripped. The script also writes `src/data/images.generated.json` and the 1200×630 social preview images (`og-*`). Unchanged photos are skipped locally. `vercel.json` serves `/img/*` with a one-year immutable cache.

The logo (`redaxe-logo.png`) is full-colour artwork on a transparent square. The script crops its empty margin and outputs WebP + PNG at 240 and 480px.

To add a photo:
1. Drop it in `assets/originals/`.
2. Add an entry to `photos.json` with `publish: true`, a category (a service slug) and alt text in both languages. Optional: `large: true` for hero use, `ogPosition: "top"` if the automatic social-preview crop cuts off the subject.
3. Run `npm run images`.
4. For a service that has no photos yet, set its `hero` and `card` in `services.js` to the new photo id.

## Estimate form

`src/components/EstimateForm.js` posts to Vercel Functions in `/api` (`formProvider: 'vercel'` in `site.js`, the only provider implemented):
- The fields are sent as JSON to `/api/estimate` (`api/estimate.js`), which validates them, drops bot submissions (honeypot field `bot-field`) and emails the request through [Resend](https://resend.com), with the customer's email as reply-to.
- **Photos** (up to 3, resized in the browser) are uploaded one by one to `/api/estimate-photo` (`api/estimate-photo.js`), checked by their first bytes, stored in a **private** Vercel Blob store under `estimate-photos/`, and served at `https://www.redaxetreeservices.com/photos/<uuid>.<ext>` (`api/photo.js`, through a rewrite in `vercel.json`). The links arrive in the email.
- If a photo upload fails, the request is still sent, with a note in place of that link. If the email can't be sent, the visitor sees a message with the phone number and email.
- Without JavaScript, the form posts the same fields (URL-encoded) to `/api/estimate` and gets a plain thank-you page. Photos need JavaScript.

Vercel setup (Project → Settings):
| Variable | What |
|---|---|
| `RESEND_API_KEY` | **Required.** API key from resend.com. Without it every request fails (the visitor is told to call). |
| `ESTIMATE_TO` | Inbox for requests. Default `redaxetreeservices@gmail.com`. |
| `ESTIMATE_FROM` | Sender on a domain verified in Resend, e.g. `Red Axe Website <estimates@redaxetreeservices.com>`. Default is Resend's test sender, which only delivers to the Resend account's own address. |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when you create a Blob store (Storage → Blob, **private**) and connect it to the project. |

`vercel.json` sets the build (`npm run build` → `out`, framework "Other" so the `/api` functions deploy next to the static export), clean URLs, the cache headers and the redirects. Vercel doesn't keep `public/img` between builds, so every deploy re-encodes the photos (about 30 seconds for the current set).

Analytics: GA4, loaded only when `gaId` is set in `site.js`. Events: `click_to_call` (any `tel:` link) and `generate_lead` (successful form submission).

## Old URLs

The previous site had `/about`, `/services`, `/service-areas` and `/blog`. A static export can't redirect, so `vercel.json` sends them (301) to the matching home page sections.
