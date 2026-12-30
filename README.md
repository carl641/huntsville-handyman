# Huntsville Handyman

A static website for a handyman / odd-jobs business in Huntsville, Alabama.
Plain HTML, CSS and JavaScript. No framework and nothing to `npm install`.

- 39 pages: home, 16 services, 11 neighborhoods, 4 guides, about, FAQ, contact, 404
- An interactive 3D cutaway house (hand-written WebGL, about 20 KB gzipped) that
  turns to show where each job happens
- A job-list builder that adds up typical time on site and sends the list as a text
- Local SEO built in: per-page titles and descriptions, structured data, sitemap,
  neighborhood pages, internal links between services, areas and guides

## Change the phone number, hours or domain

Everything about the business lives in one file: [`src/site.config.js`](src/site.config.js).

```js
phone: { display: '(256) 555-0142', e164: '+12565550142' },   // placeholder
siteUrl: 'https://carl641.github.io/huntsville-handyman',     // no trailing slash
hours: [ … ],
```

Edit it, then rebuild:

```bash
node build.js
```

Every page, the `tel:` and `sms:` links, the sitemap and the structured data
update together. The build also checks its own output (broken links, duplicate
or over-long titles, a missing `<h1>`, any stray email address) and lists what
it finds.

## Preview it

```bash
npm run serve
```

Then open <http://localhost:8080>. (Any static file server works; the pages use
relative links, so the site runs from a domain root or from a sub-folder.)

## Where things are

| You want to change…              | Edit                                                   |
| -------------------------------- | ------------------------------------------------------ |
| Phone, hours, name, domain       | `src/site.config.js`                                   |
| A service page, or the job list  | `src/content/services-outside.js`, `services-inside.js` |
| Which services exist, their order | `src/content/services.js`                             |
| A neighborhood page              | `src/content/areas.js`                                 |
| A guide, or the monthly calendar | `src/content/guides.js`, `calendar.js`                 |
| Home page wording, FAQs          | `src/content/home.js`, `faqs.js`                       |
| Page layout (HTML)               | `src/templates/*.js`                                   |
| Styles                           | `assets/css/site.css`                                  |
| Menu, job list, month tabs       | `assets/js/site.js`                                    |
| The 3D house                     | `assets/js/house/` (`scene.js` is the model)           |

The `.html` files, `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest`
and `favicon.svg` are **generated**. Change the source and rebuild; edits made
directly to them are overwritten.

In content files, text can use `**bold**` and `[links](/services/tv-mounting/)`.
Each task in a service's `tasks` list is `[label, minutes low, minutes high]`.

## Before this goes live

The site is written so that nothing on it has to be untrue, but these are
placeholders or promises that only the business can confirm:

1. **Phone number.** `(256) 555-0142` is a fictional number. Replace it.
2. **Hours** in `site.config.js`.
3. **`siteUrl`**, once a real domain points at the site. Canonical URLs, the
   sitemap and social cards all use it.
4. **The service menu.** Remove anything the business does not actually do.
   Two pages deserve a careful look against the business's real licences:
   - *Ceiling fans & light fixtures*: written as swap-outs on existing wiring
     only. Confirm with the Alabama Electrical Contractors Board (or a licensed
     electrician on the team) that this is work the business may take.
   - *Minor plumbing repairs*: kept to the fixture-level jobs the Alabama
     Plumbers and Gas Fitters Examining Board lists as not needing a licence.
5. **How the business works.** The copy says: a price before the visit is
   scheduled, stop and show the customer if something unexpected turns up,
   photos of work that is out of sight, and clean up before leaving. Change
   `src/content/home.js` (`steps`, `standards`) if any of that is not how it runs.
6. **Proof.** There are no reviews, ratings, "licensed and insured" lines or
   years-in-business claims anywhere, on purpose. Add real ones through
   `credentials`, `reviews` and `story` in `site.config.js` and they appear in
   the footer, the About page and the FAQ.
7. **Google Business Profile.** Use exactly the same name, phone number and
   service area there as on this site.

No email address appears anywhere on the site; contact is by call or text.

## Publishing

The repository root is the site, so it can be served as-is.

- **GitHub Pages:** Settings → Pages → "Deploy from a branch" → pick the branch
  and `/ (root)`. The included `.nojekyll` file tells Pages to serve the files
  untouched.
- **Anywhere else** (Netlify, Cloudflare Pages, a plain web host): upload the
  folder. There is no build step on the server; run `node build.js` first and
  commit the result.

## Notes

- The 3D house needs WebGL 2. Browsers without it, and visitors with
  JavaScript off, get a still picture of the same model
  (`assets/img/house-poster.webp`), and every service it points to is also an
  ordinary link in the page.
- Motion is reduced for visitors who ask their system for less of it.
- Fonts are self-hosted subsets under the SIL Open Font License; see
  `assets/fonts/OFL.txt`.
- Guides cite official sources (city, county and state boards). Rules and fees
  change, so re-check those pages now and then.
