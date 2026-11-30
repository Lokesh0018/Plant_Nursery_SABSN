/*
 * Build-time SEO for the static pages (used by vite.config.js). For every route in src/data/routes.js it builds
 * the <head> block (title, description, canonical, robots, Open Graph, Twitter) and the JSON-LD, and a plain-HTML
 * copy of the page's key content (its H1, intro, lists, answers and links) that goes inside #root, so the HTML
 * response already carries the page's text and links before any JavaScript runs. React replaces that copy when
 * the app starts (createRoot), so visitors and crawlers get the same content. It also builds sitemap.xml.
 *
 * Everything comes from the data files the React pages render, and nothing missing from them is invented:
 * fields the owner has not supplied (branch phone, hours, Kadiyam coordinates) are simply left out. When a
 * page's visible copy changes, change it in src/data (or here, for the few page intros quoted below) so the
 * two stay the same.
 */
import { readFileSync } from 'node:fs';
import { ROUTES, DEFAULT_OG_IMAGE, ROUTE_BY_PATH } from '../src/data/routes.js';
import { LOCATIONS, LOCATION_BY_KEY, formatAddress, mapsSearchUrl, directionsUrl } from '../src/data/locations.js';
import { LOCATION_CONTENT } from '../src/data/locationContent.js';
import { FAQS } from '../src/data/faqs.js';
import { SITE_URL, BUSINESS, MANAGING_PARTNER, waLink } from '../src/data/site.js';
import { CATEGORY_PAGES, CATEGORY_PAGE_BY_SLUG, categoryPath } from '../src/data/categoryPages.js';
import { plantCategoryDetails } from '../src/data/categoryDetails.js';
import { SERVICE_TEXT } from '../src/data/serviceText.js';
import { GALLERY_GROUPS } from '../src/data/gallery.js';

const readJson = (rel) => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const CATALOGUE = readJson('../src/data/plantCatalogue.json');
const POTS = readJson('../src/data/potCatalogue.json');
const GROUP_BY_SLUG = Object.fromEntries(CATALOGUE.map((g) => [g.slug, g]));

const abs = (p) => SITE_URL + p;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON inside <script> must not be able to close the tag
const jsonScript = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
// a catalogue botanical field that is a real name, not a placeholder such as "Nursery selection"
const verifiedBotanical = (b) => (b && !/selection|arrangement|to be confirmed|^possibly/i.test(b) ? b : '');

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const businessId = (loc) => `${abs(loc.path)}#business`;

/* ---------------------------------------------------------------- structured data */

function faqPage(faqs, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

/** Home › (parent ›) page */
function trail(route) {
  const steps = [{ name: 'Home', path: '/' }];
  if (route.parent) steps.push({ name: ROUTE_BY_PATH[route.parent].breadcrumb, path: route.parent });
  steps.push({ name: route.breadcrumb, path: route.path });
  return steps;
}

function breadcrumbs(route) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${abs(route.path)}#breadcrumb`,
    itemListElement: trail(route).map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, item: abs(s.path) })),
  };
}

function organization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BUSINESS.name,
    alternateName: [BUSINESS.shortName, 'SABSN Plant Nursery'],
    url: abs('/'),
    logo: abs(BUSINESS.logo),
    image: abs(BUSINESS.logo),
    description: 'Plant nursery providing indoor, outdoor, flowering and ornamental plants, avenue trees, fruit plants, native trees and landscaping services, with nurseries in Kadiyam near Rajahmundry and Madhurawada, Visakhapatnam, Andhra Pradesh.',
    email: BUSINESS.email,
    telephone: BUSINESS.phones[0].tel,
    contactPoint: BUSINESS.phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.tel, contactType: 'customer service', areaServed: 'IN' })),
    // the business's own profiles (BUSINESS.social); the Managing Partner's LinkedIn belongs to the Person below
    sameAs: BUSINESS.social.map((s) => s.url),
    // each physical nursery is its own LocalBusiness entity on its location page
    subOrganization: LOCATIONS.map((l) => ({ '@id': businessId(l) })),
  };
}

export const PARTNER_ID = `${SITE_URL}/about/#managing-partner`;
/** The Managing Partner, as introduced on the About page */
function managingPartner() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PARTNER_ID,
    name: MANAGING_PARTNER.name,
    jobTitle: MANAGING_PARTNER.jobTitle,
    worksFor: { '@id': ORG_ID },
    image: abs('/images/about/sabsn-founder-greenhouse.webp'),
    sameAs: [MANAGING_PARTNER.linkedin],
  };
}

function website() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: abs('/'),
    // Google picks the site name shown in results from these (https://developers.google.com/search/docs/appearance/site-names)
    name: BUSINESS.name,
    alternateName: [BUSINESS.shortName, 'SABSN Plant Nursery'],
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

/** The page itself, tied to the site, the business and its breadcrumb (pages that are not a CollectionPage) */
function webPage(route, { breadcrumb = true } = {}) {
  const url = abs(route.path);
  return {
    '@context': 'https://schema.org',
    '@type': route.path === '/about/' ? 'AboutPage' : route.path === '/contact/' ? 'ContactPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': route.location ? businessId(LOCATION_BY_KEY[route.location]) : ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(route.ogImage || DEFAULT_OG_IMAGE) },
    ...(breadcrumb && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  };
}

export function localBusiness(loc) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'GardenStore', // schema.org's type for a store selling plants and garden supplies
    '@id': businessId(loc),
    name: loc.name,
    url: abs(loc.path),
    parentOrganization: { '@id': ORG_ID },
    image: loc.photos.length ? loc.photos.map((p) => abs(p.src)) : [abs(BUSINESS.logo)],
    logo: abs(BUSINESS.logo),
    address: {
      '@type': 'PostalAddress',
      ...(loc.streetAddress && { streetAddress: loc.streetAddress }),
      addressLocality: loc.locality,
      ...(loc.district !== loc.locality && { addressSubregion: loc.district }),
      addressRegion: loc.state,
      postalCode: loc.postalCode,
      addressCountry: loc.country,
    },
    areaServed: { '@type': 'City', name: loc.market },
    hasMap: mapsSearchUrl(loc),
  };
  if (loc.coordinates) data.geo = { '@type': 'GeoCoordinates', latitude: loc.coordinates.lat, longitude: loc.coordinates.lng };
  if (loc.telephone) data.telephone = loc.telephone;
  if (loc.openingHours) data.openingHoursSpecification = loc.openingHours;
  return data;
}

/** A page that presents a collection: the visible list, as an ItemList (names and links only, no Product claims) */
function collectionPage(route, items) {
  const url = abs(route.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.url && { url: it.url }) })),
    },
  };
}

/** JSON-LD objects for one route */
export function structuredData(route) {
  const url = abs(route.path);
  if (route.path === '/') return [organization(), website(), webPage(route, { breadcrumb: false }), faqPage(FAQS, url)];
  if (route.location) {
    const loc = LOCATION_BY_KEY[route.location];
    return [localBusiness(loc), webPage(route), breadcrumbs(route), faqPage(LOCATION_CONTENT[route.location].faqs, url)];
  }
  if (route.category) {
    const page = CATEGORY_PAGE_BY_SLUG[route.category];
    const plants = GROUP_BY_SLUG[route.category].items.map((p) => ({ name: p.name }));
    return [collectionPage(route, plants), breadcrumbs(route), faqPage(page.faqs, url)];
  }
  if (route.path === '/plants/') {
    return [collectionPage(route, CATEGORY_PAGES.map((c) => ({ name: c.h1, url: abs(categoryPath(c.slug)) }))), breadcrumbs(route)];
  }
  if (route.path === '/about/') return [webPage(route), managingPartner(), breadcrumbs(route)];
  return [webPage(route), breadcrumbs(route)];
}

/* ---------------------------------------------------------------- <head> */

/** The <head> block for one route (between the seo markers in index.html) */
export function headBlock(route, { noindex = false } = {}) {
  const url = abs(route.path);
  const image = abs(route.ogImage || DEFAULT_OG_IMAGE);
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    ...(noindex ? [] : [`<link rel="canonical" href="${url}" />`]),
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${esc(BUSINESS.name)}" />`,
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    ...(noindex ? [] : [`<meta property="og:url" content="${url}" />`]),
    `<meta property="og:image" content="${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...(noindex ? [] : structuredData(route).map(jsonScript)),
    // a page's largest first-paint image, fetched alongside the HTML (a browser that can't decode `type` skips it)
    ...(route.preloadImage ? [`<link rel="preload" as="image" type="${route.preloadImage.type}" imagesrcset="${route.preloadImage.srcset}" imagesizes="${route.preloadImage.sizes}" fetchpriority="high" />`] : []),
  ];
  return tags.map((t) => `    ${t}`).join('\n');
}

/* ---------------------------------------------------------------- static page content */

const a = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const ext = (href, text) => `<a href="${esc(href)}" rel="noopener">${esc(text)}</a>`;
const ps = (arr) => arr.map((t) => `<p>${esc(t)}</p>`).join('');
const ul = (arr) => `<ul>${arr.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const faqHtml = (faqs) => `<h2>Frequently Asked Questions</h2>${faqs.map(({ q, a: ans }) => `<h3>${esc(q)}</h3><p>${esc(ans)}</p>`).join('')}`;
const categoryLinks = (slugs = CATEGORY_PAGES.map((c) => c.slug)) =>
  ul(slugs.map((s) => `${a(categoryPath(s), CATEGORY_PAGE_BY_SLUG[s].h1)} (${GROUP_BY_SLUG[s].items.length} plants)`));
const locationList = () => ul(LOCATIONS.map((l) => `${a(l.path, l.cardTitle)}: ${esc(formatAddress(l))}`));
const contactLine = () => `<p>${BUSINESS.phones.map((p) => `<a href="tel:${p.tel}">${esc(p.label)}</a>`).join(' · ')} · ${ext(waLink('Hello SABSN'), 'WhatsApp')} · ${BUSINESS.emails.map((e) => `<a href="mailto:${e}">${esc(e)}</a>`).join(' · ')}</p>`;

const SITE_NAV = [['/', 'Home'], ['/plants/', 'Plants'], ['/services/', 'Services'], ['/pots/', 'Pots'], ['/gallery/', 'Gallery'], ['/about/', 'About'], ['/contact/', 'Contact']];
const siteNav = () => `<nav aria-label="Site">${SITE_NAV.map(([h, t]) => a(h, t)).join(' · ')}</nav>`;
const crumbNav = (route) => {
  const steps = trail(route);
  return `<nav aria-label="Breadcrumb">${steps.map((s, i) => (i < steps.length - 1 ? a(s.path, s.name) : `<span>${esc(s.name)}</span>`)).join(' › ')}</nav>`;
};
const socialLine = () => `<p>${BUSINESS.social.map((s) => ext(s.url, `${s.label} ${s.handle}`)).join(' · ')} · ${ext(MANAGING_PARTNER.linkedin, `${MANAGING_PARTNER.name} on LinkedIn`)}</p>`;
const shellFooter = () => `<footer><h2>${esc(BUSINESS.fullName)}</h2>${locationList()}${contactLine()}${socialLine()}<p>${esc(BUSINESS.hoursText)}.</p></footer>`;

function homeBody() {
  // the hero's own order: the brand line, then the H1 and its description
  return `<p>${esc(BUSINESS.fullName)}</p><h1>Where Nature Finds Its Beauty.</h1>`
    + `<p>Growing beautiful flowers, healthy fruit plants, and nature’s finest greenery with care.</p>`
    + `<p>A plant nursery and landscape partner headquartered in Madhurawada, Visakhapatnam, with a second nursery in Kadiyam, near Rajahmundry, Andhra Pradesh.</p>`
    + `<h2>Plant categories</h2>${categoryLinks()}<p>${a('/plants/', 'Browse the full plant catalogue')}</p>`
    + `<h2>Services</h2>${ul(SERVICE_TEXT.map((s) => `<strong>${esc(s.title)}</strong>: ${esc(s.text)}`))}<p>${a('/services/', 'All services')}</p>`
    + `<h2>Visit us in Kadiyam or Visakhapatnam</h2>${locationList()}`
    + faqHtml(FAQS);
}

function plantsBody() {
  return `<h1>Find your kind of green.</h1>`
    + `<p>Explore palms, flowers, sculpted foliage and trees, thoughtfully arranged for your space.</p>`
    + `<h2>Plant categories</h2>${categoryLinks()}`
    + `<p>Catalogue images are illustrative. Ask the nursery about current availability, sizes and prices.</p>`
    + `<h2>Our nurseries</h2>${locationList()}`;
}

function categoryBody(route) {
  const page = CATEGORY_PAGE_BY_SLUG[route.category];
  const group = GROUP_BY_SLUG[route.category];
  const details = plantCategoryDetails[group.title];
  const plants = group.items.map((p) => {
    const bot = verifiedBotanical(p.botanical);
    return `<strong>${esc(p.name)}</strong>${bot ? ` (<i>${esc(bot)}</i>)` : ''}: ${esc(p.description)}${p.placement ? ` Styling idea: ${esc(p.placement)}.` : ''}`;
  });
  return `<h1>${esc(page.h1)} <small>${esc(page.h1Sub)}</small></h1>`
    + `<p>${esc(page.lede)}</p>`
    + (details ? ul([`Light: ${esc(details.facts.light)}`, `Care: ${esc(details.facts.care)}`, `Sizes: ${esc(details.facts.sizes)}`]) : '')
    + `<p>${ext(waLink(`Hello SABSN, I would like to enquire about ${group.title}. Please share available varieties, sizes and prices.`), `Enquire about ${group.title} on WhatsApp`)} · <a href="tel:${BUSINESS.phones[0].tel}">Call ${esc(BUSINESS.phones[0].label)}</a></p>`
    + `<h2>${esc(group.title)} in the SABSN catalogue</h2>${ul(plants)}`
    + `<p>Images are illustrative. Confirm the species, size and availability of each plant with the nursery.</p>`
    + (details ? `<h2>Care and placement</h2><p>Best for: ${esc(details.bestFor)}</p>${ul(details.tips.map(esc))}` : '')
    + `<h2>Related plant categories</h2>${categoryLinks(page.related)}`
    + `<h2>Buy ${esc(group.title.toLowerCase())} at our nurseries</h2>${locationList()}`
    + `<p>${a('/services/', 'Landscaping, plant supply and installation services')} · ${a('/plants/', 'Full plant catalogue')}</p>`
    + faqHtml(page.faqs);
}

function servicesBody() {
  return `<h1>Complete landscape services.</h1>`
    + `<p>From a single planter to a full campus landscape: plants, growing media, design, build and upkeep, all from one nursery, point to point.</p>`
    + `<h2>Ten ways to bring your space to life.</h2>${SERVICE_TEXT.map((s) => `<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>`).join('')}`
    + `<p>${a('/plants/', 'Plant catalogue')} · ${a('/pots/', 'Pots & planters')} · ${a('/contact/', 'Plan a project')}</p>`;
}

function potsBody() {
  return `<h1>Good roots. Beautiful pots.</h1>`
    + `<p>From the warmth of clay to clean contemporary forms, find a home for every kind of green.</p>`
    + `<h2>Pots for every setting.</h2>${POTS.map((g) => `<h3>${esc(g.title)}</h3>${ul(g.items.map((it) => esc(it.name)))}`).join('')}`
    + `<p>Images show illustrative styles. Please confirm current stock, dimensions, materials and prices with the nursery.</p>`;
}

function galleryBody() {
  return `<h1>Our Gallery</h1>`
    + `<p>Landscapes we plant and look after, stock from our nursery beds in Kadiyam, and the clients and partners we work with.</p>`
    + GALLERY_GROUPS.map((g) => `<h2>${esc(g.title)}</h2><p>${esc(g.blurb)}</p>`).join('');
}

function aboutBody() {
  return `<h1>Built around plants. Delivered with care.</h1>`
    + `<p>Sri Ayyappa Bala Sai Nursery is a complete nursery and landscape partner headquartered in Madhurawada, Visakhapatnam, with a second nursery in Kadiyam, near Rajahmundry. We supply indoor, outdoor and ornamental plants, and handle landscaping, garden establishment, planting and ongoing maintenance for corporate, public-sector and private clients.</p>`
    + `<p>Our mission: to support customers with suitable plant choices and coordinated service from supply through establishment and maintenance.</p>`
    + `<h2>Talk to ${esc(MANAGING_PARTNER.name)}</h2><p>${esc(MANAGING_PARTNER.jobTitle)} · ${ext(MANAGING_PARTNER.linkedin, 'LinkedIn')}</p>`
    + `<h2>Our nurseries</h2>${locationList()}<p>${a('/services/', 'Our services')} · ${a('/gallery/', 'Projects and photographs')}</p>`;
}

function contactBody() {
  return `<h1>Let’s talk plants.</h1>`
    + `<p>Choosing plants for a home, planning a landscape or ordering in bulk, call, message or visit the nursery and we will help you find the right green.</p>`
    + `<h2>Reach the nursery</h2>${contactLine()}`
    + `<h2>Visit</h2>${ul(LOCATIONS.map((l) => `${a(l.path, l.name)}<br />${esc(formatAddress(l))} · ${ext(directionsUrl(l), 'Directions')}`))}`;
}

function locationBody(route) {
  const loc = LOCATION_BY_KEY[route.location];
  const c = LOCATION_CONTENT[route.location];
  const other = LOCATIONS.find((l) => l.key !== loc.key);
  return `<h1>${esc(c.h1)}</h1>${ps(c.hero)}`
    + `<h2>${esc(c.about.title)}</h2>${ps(c.about.body)}`
    + `<h2>Explore Our Plant Collection</h2>${categoryLinks(c.categories.filter((s) => CATEGORY_PAGE_BY_SLUG[s]))}`
    + `<h2>${esc(c.landscapingTitle)}</h2><p>SABSN plans, plants and maintains green spaces for homes and businesses: residential gardens, commercial properties, outdoor spaces and larger green development projects, with plants supplied from the nursery. ${a('/services/', 'Our services')}</p>`
    + `<h2>${esc(c.visitTitle)}</h2><address>${esc(loc.name)}<br />${esc(formatAddress(loc))}</address>`
    + `<p>${ext(directionsUrl(loc), 'Get directions on Google Maps')} · <a href="tel:${BUSINESS.phones[0].tel}">${esc(BUSINESS.phones[0].label)}</a> · ${a('/contact/', 'Contact')}</p>`
    + `<p>Also visit: ${a(other.path, other.cardTitle)}</p>`
    + faqHtml(c.faqs);
}

const BODIES = {
  '/': homeBody, '/plants/': plantsBody, '/services/': servicesBody, '/pots/': potsBody,
  '/gallery/': galleryBody, '/about/': aboutBody, '/contact/': contactBody,
};

/**
 * The plain-HTML copy of a page's key content, placed inside #root. It is what the page shows (same data, same
 * copy), not a crawler-only version: anyone who opens the page without JavaScript reads it too.
 */
export function pageShell(route) {
  const body = route.location ? locationBody(route) : route.category ? categoryBody(route) : BODIES[route.path]?.(route);
  if (!body) return '';
  return `<div class="seo-shell">${siteNav()}${route.path === '/' ? '' : crumbNav(route)}<main>${body}</main>${shellFooter()}</div>`;
}

/** Minimal styling for the shell, so the moment before the app starts reads as the forest header, not raw text */
export const SHELL_STYLE = '<style>.seo-shell{min-height:100vh;padding:120px 6vw 4rem;background:#0f2d1b;color:#f4ecd9;font:16px/1.7 system-ui,sans-serif}.seo-shell a{color:#c9d98a}.seo-shell h1{font:400 2.4rem/1.1 Georgia,serif;margin:.6rem 0 1rem}.seo-shell h1 small{display:block;font-size:.55em;opacity:.8}.seo-shell h2{font:400 1.5rem Georgia,serif;margin:2rem 0 .6rem}.seo-shell h3{font-size:1rem;margin:1.2rem 0 .2rem}.seo-shell address{font-style:normal}.seo-shell footer{margin-top:3rem;border-top:1px solid #f4ecd933;padding-top:1rem}</style>';

export function sitemapXml(date) {
  const urls = ROUTES.map((r) => `  <url>\n    <loc>${abs(r.path)}</loc>\n    <lastmod>${date}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export { ROUTES };
