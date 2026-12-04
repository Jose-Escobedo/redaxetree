# What to collect for Red Axe Tree Services

The site shows nothing that hasn't been confirmed. Each item below is either a marked placeholder on the site (dashed box labelled **Placeholder**, visible only when `showPlaceholders: true`; it is `false` on the live site) or something that stays hidden until it's filled in. Once you have an answer, update the file listed next to it.

## Needed before launch

| # | Item | Where it goes | Currently |
|---|---|---|---|
| 1 | **CSLB license number** (tree service is usually C-61/D-49) | `src/config/site.js`, `licenseNumber` | Empty, so every license line is hidden (top bar, hero, form sidebar, footer, FAQ, schema). The old site said "fully licensed and insured"; that claim was removed until confirmed |
| 2 | **Insurance:** what coverage, if they want it listed | FAQ "Are you licensed and insured?" in `src/i18n/dictionaries.js` | Not mentioned. FAQ shows a placeholder |
| 3 | ~~Reviews~~ **Done (2026-12-03):** 5 reviews from customer texts, shown word for word with 5 stars each. Still useful: the Google or Yelp profile link | `src/data/reviews.js`; `reviewsUrl` in `site.js` | A "Read more reviews" button appears once `reviewsUrl` is set |
| 4 | **Owner name and years in business** | `owner`, `yearsInBusiness` in `site.js` | Empty, hidden. Never guessed |
| 5 | **Short company story** (how Red Axe started) | `home.teamText` in `src/i18n/dictionaries.js` | About section uses the old site's general copy |
| 6 | **Photo of the owner or crew in Red Axe shirts** | `assets/originals/` + `photos.json`, then `Team` in `src/components/Sections.js` | The About section uses a job photo |
| 7 | **Do they speak Spanish on the phone?** | `speaksSpanish` in `site.js` | `true` (assumed from the request for a Spanish site). Controls "¡Hablamos Español!" and the Spanish FAQ |
| 8 | **Instagram handle** (a QR code exists, but the handle wasn't confirmed) | `instagram`, `instagramHandle` in `site.js` | Empty, hidden |
| 9 | **GA4 measurement ID** (new property, or an existing one) | `gaId` in `site.js` | Empty, so no analytics script loads. The privacy policy switches its analytics section on automatically |
| 10 | **Photos of stump grinding, emergency/storm cleanup and land clearing jobs** | `photos.json` (category = service slug), then `hero`/`card` in `services.js` | Those three pages use a patterned header and an icon |
| 11 | **Larger copies of `palmtreeremoval2.jpg` (480px) and `treeremoval5.jpg` (348px)** | `assets/originals/` | Both are published but small. The palm "after" photo is only used as a thumbnail and in the gallery |
| 12 | **Confirm `treeremoval4.jpeg` is a trimming job** (the tree is being cut back heavily; it could be a removal in progress) | `category` in `photos.json` | Filed under Tree Trimming |
| 13 | **Confirm the palm photos are a before/after of the same job** | Could be labelled before/after in the gallery | Shown as two separate photos, no labels |
| 14 | **Emergency availability:** 24/7, or business hours only? Business hours in general? | `emergency-tree-service` copy in `services.js`; could be added to `site.js` and schema | The copy says "prompt response", never "24/7" |
| 15 | **Confirm the 4-step process** (call/photos → free estimate → work → cleanup) and that **cleanup is always included** | `home.process`, FAQ in `src/i18n/dictionaries.js` | Written from the old site's copy ("cleanup and debris removal included") |
| 16 | **Confirm commercial and HOA work** | Hero facts ("Residential & commercial"), land clearing copy | Kept from the old site's copy |
| 17 | **Native-speaker review of the Spanish copy** | `es` in `src/i18n/dictionaries.js`, `es` in `src/data/services.js` | Draft translation |
| 18 | **Privacy policy sign-off** | `src/views/privacy.js`, `privacyLastUpdated` in `site.js` | Old policy plus photos, Vercel/Resend and (conditional) analytics sections |

## Vercel settings

Done (2026-12-03): the estimate form works on the live site. A test request with a photo was emailed to `redaxetreeservices@gmail.com` and received, and the photo link opened.

- [x] **Resend:** account and API key (`RESEND_API_KEY` in Vercel).
- [x] **Blob:** private store connected to the project (`BLOB_STORE_ID`, authenticated through Vercel's OIDC; no read-write token needed).
- [x] Live test request with a photo: email received, photo link opens.
- [x] Deploys use `vercel.json` (build `npm run build`, output `out`, `/api` functions).
- [x] Old URLs `/about`, `/services`, `/service-areas`, `/blog` redirect (checked on the live site).
- [ ] Optional: verify `redaxetreeservices.com` in Resend and set `ESTIMATE_FROM` (e.g. `Red Axe Website <estimates@redaxetreeservices.com>`), so requests come from the business's own domain and are less likely to land in spam.
- [ ] Optional: delete the test photo in Vercel → Storage → Blob (`estimate-photos/a8591c67-…jpg`).
- [ ] Submit `https://www.redaxetreeservices.com/sitemap.xml` in Google Search Console, and paste the URL into iMessage or Slack to check the link preview.
- [ ] `showPlaceholders` is `false` for the live site. Set it to `true` locally (`npm run dev`) to see every placeholder box.
