// Every public page: its canonical path (always with a trailing slash), title, meta description, social image
// and breadcrumb label. Read by the pages (document.title) and by the build, which writes each page's own
// index.html head, the sitemap and the structured data from it (vite.config.js). Plain data only.

import { CATEGORY_PAGES, categoryPath } from './categoryPages.js';

export const DEFAULT_OG_IMAGE = '/images/gallery/palms-1280.webp';

export const ROUTES = [
  {
    path: '/',
    title: 'SABSN Plant Nursery | Kadiyam (Rajahmundry) & Visakhapatnam',
    description: 'Indoor, outdoor, flowering, fruit and topiary plants at SABSN nurseries in Kadiyam near Rajahmundry and Madhurawada, Visakhapatnam. Bulk orders and landscaping.',
    ogImage: '/images/gallery/palms-1280.webp',
    priority: '1.0',
  },
  {
    path: '/plant-nursery-rajahmundry/',
    title: 'Plant Nursery in Kadiyam Near Rajahmundry | SABSN',
    description: 'Indoor, outdoor, flowering, ornamental and fruit plants at SABSN Nursery, Kadiyam near Rajahmundry. Visit for plant sales, bulk orders, delivery and landscaping.',
    ogImage: '/images/about/rajahmundry-nursery.webp',
    breadcrumb: 'Plant Nursery Near Rajahmundry',
    location: 'kadiyam',
    priority: '0.9',
  },
  {
    path: '/plant-nursery-visakhapatnam/',
    title: 'Plant Nursery in Madhurawada, Visakhapatnam | SABSN',
    description: 'Indoor, outdoor, flowering, ornamental and fruit plants at SABSN Nursery in Madhurawada, Visakhapatnam. Plant sales, landscaping, bulk orders and delivery.',
    ogImage: '/images/about/visakhapatnam-nursery.webp',
    breadcrumb: 'Plant Nursery in Visakhapatnam',
    location: 'visakhapatnam',
    priority: '0.9',
  },
  {
    path: '/plants/',
    title: 'Plant Catalogue | SABSN – Sri Ayyappa Bala Sai Nursery',
    description: 'Browse the SABSN plant catalogue: indoor, outdoor, flowering and topiary plants, avenue trees, fruit plants and ground cover. Ask about availability on WhatsApp.',
    ogImage: '/images/gallery/palms-1280.webp',
    breadcrumb: 'Plants',
    priority: '0.8',
    // the header's heart-stand photo is this page's largest first paint: fetch it with the HTML, not after the JS.
    // Must match the <source type="image/avif"> in PlantsPage.jsx so the browser reuses the preloaded file.
    preloadImage: {
      type: 'image/avif',
      srcset: '/images/plants/header/heart-stand-480.avif 480w, /images/plants/header/heart-stand.avif 800w',
      sizes: '(max-width: 560px) 92vw, (max-width: 900px) 440px, 560px',
    },
  },
  {
    path: '/services/',
    title: 'Landscaping & Plant Services | SABSN Nursery',
    description: 'Landscaping, plant supply and installation, garden establishment and maintenance from SABSN for residential, commercial and institutional spaces.',
    ogImage: '/images/gallery/airport-1280.webp',
    breadcrumb: 'Services',
    priority: '0.8',
  },
  {
    path: '/pots/',
    title: 'Pots & Planters | SABSN – Sri Ayyappa Bala Sai Nursery',
    description: 'Terracotta, ceramic, cement, fibre and designer pots and planters from SABSN. Find a planter for every plant and enquire about sizes and finishes.',
    ogImage: '/images/gallery/palms-1280.webp',
    breadcrumb: 'Pots & Planters',
    priority: '0.6',
  },
  {
    path: '/gallery/',
    title: 'Gallery | SABSN – Sri Ayyappa Bala Sai Nursery',
    description: 'Photographs of landscapes SABSN plants and maintains, stock from the nursery beds, and the clients and partners the nursery works with.',
    ogImage: '/images/gallery/visit-airport-1280.webp',
    breadcrumb: 'Gallery',
    priority: '0.6',
  },
  {
    path: '/about/',
    title: 'About Us | SABSN – Sri Ayyappa Bala Sai Nursery',
    description: 'Sri Ayyappa Bala Sai Nursery (SABSN) is a plant nursery and landscape partner with nurseries in Kadiyam near Rajahmundry and Madhurawada, Visakhapatnam.',
    ogImage: '/images/gallery/palms-1280.webp',
    breadcrumb: 'About',
    priority: '0.7',
  },
  {
    path: '/contact/',
    title: 'Contact | SABSN – Sri Ayyappa Bala Sai Nursery',
    description: 'Call, WhatsApp, email or visit SABSN in Kadiyam near Rajahmundry or Madhurawada, Visakhapatnam, for plants, bulk orders, delivery and landscaping.',
    ogImage: '/images/gallery/palms-1280.webp',
    breadcrumb: 'Contact',
    priority: '0.7',
  },
  // the eight plant category landing pages (copy in categoryPages.js, plants from plantCatalogue.json)
  ...CATEGORY_PAGES.map((c) => ({
    path: categoryPath(c.slug),
    title: c.title,
    description: c.description,
    ogImage: '/images/gallery/palms-1280.webp',
    breadcrumb: c.h1,
    parent: '/plants/',
    category: c.slug,
    priority: '0.8',
  })),
];

export const ROUTE_BY_PATH = Object.fromEntries(ROUTES.map((r) => [r.path, r]));

/** The route entry for a pathname, with or without its trailing slash */
export function routeFor(pathname) {
  const p = pathname.replace(/\/+$/, '') + '/';
  return ROUTE_BY_PATH[p === '//' ? '/' : p] || null;
}
