// ---------------------------------------------------------------------------
// SITE CONFIG — edit these values as details are confirmed.
// Everything with a [PLACEHOLDER] must be replaced before launch.
// Nothing here is invented; placeholders are intentional.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'ML Notary Services',
  shortName: 'ML Notary',
  tagline: 'Mobile Notary · Spokane',

  // Contact — REPLACE these.
  phone: '[PHONE]', // display form, e.g. (509) 555-1234
  phoneHref: '', // digits only for tap-to-call, e.g. +15095551234  (leave '' until set)
  email: 'hello@spokanenotaryservices.com', // set up this inbox (or change it)

  // Web — canonical domain, used for SEO (canonical URLs, sitemap, robots, JSON-LD).
  domain: 'spokanenotaryservices.com',
  get baseUrl() {
    return `https://${this.domain}`;
  },

  // Location / service area
  city: 'Spokane',
  state: 'WA',
  // Kept in sync with lib/serviceAreas.js (the towns with dedicated pages).
  areas: [
    'Spokane',
    'Spokane Valley',
    'Liberty Lake',
    'South Hill',
    'Airway Heights',
    'Cheney',
    'Deer Park',
  ],
  hours: 'By appointment · evenings & weekends available',

  // Booking — REPLACE with your Calendly link, e.g. https://calendly.com/your-name/notary
  calendlyUrl: '',

  // Analytics — REPLACE with your GA4 Measurement ID, e.g. G-XXXXXXXXXX
  gaId: '',

  // Trust badges — ONLY the ones confirmed true. Add more when confirmed.
  badges: ['Commissioned in WA', 'Bonded & Insured'],

  // The notary + Washington State commission details (shown on About + footer).
  notaryName: 'Malea',
  commission: '26012776',
  commissionExpires: '06/06/2030',
};

// Convenience: a tel: href that safely no-ops until the number is filled in.
export const telHref = SITE.phoneHref ? `tel:${SITE.phoneHref}` : '#';
