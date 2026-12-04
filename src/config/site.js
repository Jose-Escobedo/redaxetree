// Single source of truth for business details.
// Anything left empty ('' or null) is hidden on the site.

export const site = {
  name: 'Red Axe Tree Services',
  shortName: 'Red Axe',
  url: 'https://www.redaxetreeservices.com', // primary domain on Vercel (the bare domain redirects here)

  // Same line as the owner's other business (confirmed 2026-12-03).
  phoneDisplay: '(818) 809-5041',
  phoneHref: 'tel:+18188095041',
  phoneSchema: '+1-818-809-5041',
  email: 'redaxetreeservices@gmail.com',

  // Instagram profile, e.g. 'https://www.instagram.com/redaxetreeservices/' and '@redaxetreeservices'.
  // Empty = the Instagram links are hidden.
  instagram: '',
  instagramHandle: '',

  // Google Business / Yelp profile where people can read and leave reviews. Empty = hidden.
  reviewsUrl: '',

  city: 'Los Angeles',
  region: 'CA',

  // Owner name and years in business. Empty = hidden (never guessed).
  owner: '',
  yearsInBusiness: null,

  // Shows "¡Hablamos Español!" and the Spanish FAQ answer. Set from the request for a
  // Spanish site; confirm the crew takes calls in Spanish, or set to false.
  speaksSpanish: true,

  // Cities shown in the service area section, FAQ and structured data
  // (from the previous site's Service Areas page).
  serviceCities: [
    { en: 'Los Angeles', es: 'Los Ángeles', type: 'City' },
    { en: 'San Fernando Valley', es: 'Valle de San Fernando', type: 'Place' },
    { en: 'Burbank', es: 'Burbank', type: 'City' },
    { en: 'Glendale', es: 'Glendale', type: 'City' },
    { en: 'Pasadena', es: 'Pasadena', type: 'City' },
    { en: 'North Hollywood', es: 'North Hollywood', type: 'Place' },
    { en: 'Studio City', es: 'Studio City', type: 'Place' },
    { en: 'Sherman Oaks', es: 'Sherman Oaks', type: 'Place' },
    { en: 'Van Nuys', es: 'Van Nuys', type: 'Place' },
    { en: 'Encino', es: 'Encino', type: 'Place' },
    { en: 'Woodland Hills', es: 'Woodland Hills', type: 'Place' },
    { en: 'Calabasas', es: 'Calabasas', type: 'City' },
    { en: 'Santa Monica', es: 'Santa Mónica', type: 'City' },
    { en: 'West Hollywood', es: 'West Hollywood', type: 'City' },
    { en: 'Hollywood', es: 'Hollywood', type: 'Place' },
    { en: 'Downtown Los Angeles', es: 'Centro de Los Ángeles', type: 'Place' },
  ],

  // California contractor license number (tree service is usually C-61/D-49), e.g. '1234567'.
  // While empty, every license line on the site is hidden.
  licenseNumber: '',

  // Only 'vercel' is implemented: api/estimate.js emails requests (Resend), photos go to Vercel Blob.
  // Needs RESEND_API_KEY and a connected Blob store in Vercel (see README).
  formProvider: 'vercel',

  // Marked placeholders for content still to be collected (see CHECKLIST.md).
  // Set to false to hide them all for launch.
  showPlaceholders: false,

  // GA4 measurement ID, e.g. 'G-XXXXXXXXXX'. Empty = no analytics script is loaded at all.
  gaId: '',
  privacyLastUpdated: { en: 'December 3, 2026', es: '3 de diciembre de 2026' },
};

export const hasLicense = () => Boolean(site.licenseNumber && String(site.licenseNumber).trim());
