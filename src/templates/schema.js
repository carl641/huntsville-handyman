/*
 * Structured data (JSON-LD). One @graph per page.
 *
 * Nothing here invents facts: the street address and profiles are only
 * emitted when they are filled in in site.config.js. Ratings are never
 * marked up, even when config.reviews is set: search engines do not accept
 * a business's own rating markup, so reviews are shown as plain text only.
 */
import { plain, serviceUrl, areaUrl } from './util.js';

const DAY = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };

export const ids = (site) => ({
  business: `${site.config.siteUrl}/#business`,
  website: `${site.config.siteUrl}/#website`,
});

const servedPlaces = (site) => [
  { '@type': 'City', name: 'Huntsville', containedInPlace: { '@type': 'State', name: 'Alabama' } },
  { '@type': 'City', name: 'Madison', containedInPlace: { '@type': 'State', name: 'Alabama' } },
  { '@type': 'AdministrativeArea', name: 'Madison County, Alabama' },
];

/** The business. `full` adds the service catalogue and neighbourhoods (home page). */
export function business(site, full = false) {
  const c = site.config;
  const node = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': ids(site).business,
    name: c.name,
    description: `Handyman services for homes in ${c.city}, Madison and ${c.county}, ${c.stateName}: small repairs, installs, odd jobs and whole to-do lists.`,
    url: `${c.siteUrl}/`,
    telephone: c.phone.e164,
    image: `${c.siteUrl}/assets/img/og.jpg`,
    logo: `${c.siteUrl}/assets/img/icon-512.png`,
    address: {
      '@type': 'PostalAddress',
      ...(c.streetAddress ? { streetAddress: c.streetAddress } : {}),
      addressLocality: c.city,
      addressRegion: c.state,
      ...(c.postalCode ? { postalCode: c.postalCode } : {}),
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.lat, longitude: c.geo.lng },
    areaServed: servedPlaces(site),
    openingHoursSpecification: c.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => DAY[d]),
      opens: h.open,
      closes: h.close,
    })),
  };
  if (c.profiles && c.profiles.length) node.sameAs = c.profiles;
  if (full) {
    node.areaServed = [
      ...servedPlaces(site),
      ...site.areas.map((a) => ({ '@type': 'Place', name: a.place, url: c.siteUrl + areaUrl(a) })),
    ];
    node.knowsAbout = site.services.map((s) => s.name);
    node.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Handyman services',
      itemListElement: site.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: c.siteUrl + serviceUrl(s) },
      })),
    };
  }
  return node;
}

export function website(site) {
  const c = site.config;
  return {
    '@type': 'WebSite',
    '@id': ids(site).website,
    url: `${c.siteUrl}/`,
    name: c.name,
    description: c.tagline,
    inLanguage: 'en-US',
    publisher: { '@id': ids(site).business },
  };
}

export function webpage(ctx, { title, description, type = 'WebPage', crumbs, modified }) {
  const node = {
    '@type': type,
    '@id': `${ctx.url}#webpage`,
    url: ctx.url,
    name: title,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': ids(ctx.site).website },
    about: { '@id': ids(ctx.site).business },
  };
  if (crumbs) node.breadcrumb = { '@id': `${ctx.url}#breadcrumb` };
  if (modified) node.dateModified = modified;
  return node;
}

/** crumbs: [[label, '/path/'], …] — the last one is the current page. */
export function breadcrumb(ctx, crumbs) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${ctx.url}#breadcrumb`,
    itemListElement: crumbs.map(([name, url], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: ctx.abs(url),
    })),
  };
}

export function faqPage(ctx, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${ctx.url}#faq`,
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: plain(a) },
    })),
  };
}

export function service(ctx, s, place) {
  return {
    '@type': 'Service',
    '@id': `${ctx.url}#service`,
    name: place ? `${s.name} in ${place}` : s.name,
    serviceType: s.name,
    description: s.metaDesc,
    url: ctx.url,
    provider: { '@id': ids(ctx.site).business },
    areaServed: servedPlaces(ctx.site),
  };
}

export function article(ctx, g) {
  const c = ctx.site.config;
  return {
    '@type': 'Article',
    '@id': `${ctx.url}#article`,
    headline: g.title,
    description: g.metaDesc,
    datePublished: g.updated,
    dateModified: g.updated,
    inLanguage: 'en-US',
    image: `${c.siteUrl}/assets/img/og.jpg`,
    mainEntityOfPage: { '@id': `${ctx.url}#webpage` },
    author: { '@id': ids(ctx.site).business },
    publisher: { '@id': ids(ctx.site).business },
  };
}

export function itemList(ctx, name, items) {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: items.map(([label, url], i) => ({ '@type': 'ListItem', position: i + 1, name: label, url: ctx.abs(url) })),
  };
}

/** Serialise a graph for a <script type="application/ld+json"> block. */
export function ld(nodes) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
  return `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`;
}
