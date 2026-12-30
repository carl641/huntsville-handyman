/*
 * site.config.js — the one file to edit for business details.
 *
 * Change something here, run `node build.js`, and every page, the sitemap
 * and the structured data update together.
 */
export default {
  /* ── Who ─────────────────────────────────────────────────────────── */
  name: 'Huntsville Handyman',
  shortName: 'HSV Handyman',
  tagline: 'Odd jobs & home repairs for the Rocket City',

  /* ── Phone ───────────────────────────────────────────────────────────
   * PLACEHOLDER. 555-01xx numbers are reserved for fiction, so this one
   * rings nobody. Swap both lines when the real number is live.          */
  phone: {
    display: '(256) 555-0142',
    e164: '+12565550142',
  },
  textable: true,              // show "text us" options and the sms: buttons

  /* ── Where the site lives ────────────────────────────────────────────
   * Used for canonical URLs, the sitemap and social cards. No trailing
   * slash. Update this the day the real domain points here.              */
  siteUrl: 'https://carl641.github.io/huntsville-handyman',

  /* ── Place ───────────────────────────────────────────────────────── */
  city: 'Huntsville',
  state: 'AL',
  stateName: 'Alabama',
  county: 'Madison County',
  postalCode: '',              // optional; leave blank for a service-area business
  streetAddress: '',           // optional; leave blank to keep it off the site
  geo: { lat: 34.7304, lng: -86.5861 },   // downtown Huntsville

  /* ── Hours (confirm before launch) ───────────────────────────────────
   * Shown in the header, the contact page and the structured data.
   * days: Mo Tu We Th Fr Sa Su                                           */
  hours: [
    { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '07:30', close: '18:00', label: 'Mon–Fri', text: '7:30am–6pm' },
    { days: ['Sa'], open: '08:00', close: '14:00', label: 'Sat', text: '8am–2pm' },
  ],
  hoursShort: 'Mon–Fri 7:30–6 · Sat 8–2',

  /* ── The menu: work that takes an Alabama license ────────────────────
   * All off, because the business holds none of these licenses today.
   * Change a line to true once it does, then rebuild. That adds the pages
   * and puts the matching wording back on the pages that mention the work.
   * It never prints a license claim: that is what `credentials` is for.
   *
   *   fansAndLights        replacing ceiling fans and light fixtures  (page)
   *   switchesAndOutlets   switches and outlets  (page), smart switches,
   *                        hard-wired smoke alarms
   *     → Alabama Electrical Contractors Board, aecb.alabama.gov
   *   doorbellsAndCameras  video doorbells and security cameras  (page)
   *   locks                deadbolts, keyed knobs, smart locks
   *     → Electronic Security Board of Licensure, aesbl.alabama.gov
   *       (this board requires a license to advertise the work, too)
   *   plumbing             garbage disposals  (page), pulling a toilet,
   *                        opening a sink trap
   *     → Plumbers and Gas Fitters Examining Board, pgfb.alabama.gov      */
  licensedWork: {
    fansAndLights: false,
    switchesAndOutlets: false,
    doorbellsAndCameras: false,
    locks: false,
    plumbing: false,
  },

  /* Switch any other page off by its key, e.g. ['commercial', 'dryer'].
   * Keys are listed in src/content/services.js.                          */
  pagesOff: [],

  /* Older pages, written and kept but not on the menu. List a key to bring
   * it back: gutters, wash, yard, fence, deck, junk, moving, paint        */
  extras: [],

  /* ── Proof you can back up ───────────────────────────────────────────
   * Leave these empty until they are true and you can show it. Nothing
   * is printed while they are empty.
   *   credentials: short lines, e.g. ['Insured: general liability']
   *                → footer, About page and a licenses-and-insurance FAQ
   *   reviews:     { rating: 4.9, count: 37, source: 'Google', url: 'https://…' }
   *                → one line of text linking to the reviews
   *   story:       paragraphs for a "Who we are" section on the About page,
   *                e.g. who does the work and how long they have done it  */
  credentials: [],
  reviews: null,
  story: [],

  /* ── Social profiles (optional, for structured data "sameAs") ─────── */
  profiles: [],

  /* ── Colours used outside the stylesheet ─────────────────────────── */
  themeColor: '#EFE9DC',
};
