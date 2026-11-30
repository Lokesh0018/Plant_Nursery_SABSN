import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Leaf, MapPin, Phone, MessageCircle, ArrowRight, Armchair, Sun, Flower2, Shrub, Apple, Trees, TreePine, ChevronRight, Check, Package, Truck, Store } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import VineOrnament from '../components/shared/VineOrnament';
import VineDivider from '../components/shared/VineDivider';
import IndoorPlants from '../components/plants/IndoorPlants';
import Faq from '../components/home/Faq';
import useOffscreenPause from '../hooks/useOffscreenPause';
import CATALOGUE_INDEX from 'virtual:plant-index';
import { CATEGORY_PAGE_BY_SLUG, categoryPath } from '../data/categoryPages';
import { plantCategoryDetails } from '../data/categoryDetails';
import { LOCATIONS, formatAddress } from '../data/locations';
import { BUSINESS, waLink } from '../data/site';
import { routeFor } from '../data/routes';
import './LocationPage.css';
import './PlantsPage.css';
import './CategoryPage.css';

const Footer = lazy(() => import('../components/layout/Footer'));
// the full catalogue is its own chunk (shared with /plants/): fetched as soon as this page's code runs
const cataloguePromise = import('../data/plantCatalogue.json').then((m) => m.default);

const CATEGORY_ICONS = {
  'indoor-plants': Armchair,
  'outdoor-plants': Sun,
  'flowering-plants': Flower2,
  'ornamental-topiary-plants': Shrub,
  'avenue-shade-trees': Trees,
  'fruit-plants': Apple,
  'native-forest-trees': TreePine,
  'ground-cover-landscape-plants': Leaf,
};

/*
 * The eight plant category landing pages, /plants/<slug>/. Copy from src/data/categoryPages.js, the plants from
 * the catalogue (the same grid and detail window as /plants/), the care facts from categoryDetails.js. The build
 * writes each page's head, structured data and a plain-HTML copy of this content (seo/build-seo.js).
 */
export default function CategoryPage({ slug }) {
  const page = CATEGORY_PAGE_BY_SLUG[slug];
  const route = routeFor(categoryPath(slug));
  const index = CATALOGUE_INDEX.find((g) => g.slug === slug);
  const details = plantCategoryDetails[index.title];
  const Icon = CATEGORY_ICONS[slug] || Leaf;
  const heroRef = useRef(null);
  useOffscreenPause(heroRef);
  useEffect(() => { document.title = route.title; }, [route.title]);

  const [group, setGroup] = useState(null);
  useEffect(() => {
    let live = true;
    cataloguePromise.then((groups) => { if (live) setGroup(groups.find((g) => g.slug === slug)); });
    return () => { live = false; };
  }, [slug]);

  const enquiry = waLink(`Hello SABSN, I would like to enquire about ${index.title}. Please share available varieties, sizes and prices.`);

  return (
    <div className="location-page category-page">
      <Navbar page="plant-category" section="plants" />

      <header ref={heroRef} className="lp-hero">
        <img className="lp-corner" src="/images/home/hero/foliage-tr.webp" alt="" width="372" height="420" aria-hidden="true" decoding="async" />
        <Leaf className="lp-watermark" strokeWidth={0.6} aria-hidden="true" />
        <div className="lp-hero-copy">
          <nav className="lp-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a><ChevronRight size={13} aria-hidden="true" /></li>
              <li><a href="/plants/">Plants</a><ChevronRight size={13} aria-hidden="true" /></li>
              <li aria-current="page">{route.breadcrumb}</li>
            </ol>
          </nav>
          <p className="lp-eyebrow">Plant catalogue · {index.count} plants</p>
          <h1 className="lp-title">
            {page.h1}
            <span className="lp-title-sub"> {page.h1Sub}</span>
          </h1>
          <VineOrnament />
          <p className="lp-lede">{page.lede}</p>
          <div className="lp-actions">
            <a className="lp-btn" href={enquiry} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" /> Enquire on WhatsApp
            </a>
            <a className="lp-btn lp-btn--ghost" href={`tel:${BUSINESS.phones[0].tel}`}>
              <Phone size={16} strokeWidth={2.2} aria-hidden="true" /> Call
            </a>
            <a className="lp-btn lp-btn--ghost" href="#catalogue">See the plants <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

        {/* the category at a glance (the same facts as the home page's category window) */}
        <aside className="lp-branch" aria-label={`${index.title} at a glance`}>
          <div className="lp-branch-photo lp-branch-photo--plain" aria-hidden="true">
            <Icon size={34} strokeWidth={1.6} />
          </div>
          <div className="lp-branch-body">
            <p className="lp-branch-kicker"><Store size={14} aria-hidden="true" />{index.title} at a glance</p>
            {details && (
              <dl className="cat-facts">
                <div><dt>Light</dt><dd>{details.facts.light}</dd></div>
                <div><dt>Care</dt><dd>{details.facts.care}</dd></div>
                <div><dt>Sizes</dt><dd>{details.facts.sizes}</dd></div>
              </dl>
            )}
            <ul className="lp-branch-facts">
              <li><Package size={15} aria-hidden="true" />Bulk orders accepted</li>
              <li><Truck size={15} aria-hidden="true" />Plant delivery available</li>
            </ul>
          </div>
        </aside>
      </header>

      <VineDivider variant="ramp" id={`cat-${slug}-top`} from="#163624" to="#F7F3EA" />

      <main>
        {/* the plants: the catalogue's own grid and detail window */}
        {/* inside the Plants page's own scope, so the cards and detail window look exactly as they do on /plants/ */}
        <div className="plants-page cat-catalogue" id="catalogue">
          {group
            ? <IndoorPlants icon={Icon} items={group.items} category={group.title} slug={slug} title={`${group.title} in our catalogue`} subtitle="Select a plant for its details, then enquire about availability, size and price." />
            : <p className="cat-loading" role="status">Loading the plants…</p>}
          <p className="cat-note">Images are illustrative. Confirm the species, size and availability of each plant with the nursery.</p>
        </div>

        <div className="lp-main lp-main--after">
          {details && (
            <section className="lp-section" aria-labelledby="cat-care-title">
              <div className="lp-head">
                <p className="lp-kicker">Care &amp; placement</p>
                <h2 id="cat-care-title">Growing {index.title.toLowerCase()}</h2>
                <p><strong>Best for:</strong> {details.bestFor}</p>
              </div>
              <ul className="lp-checks">
                {details.tips.map((t) => <li key={t}><Check size={16} aria-hidden="true" /><span>{t}</span></li>)}
              </ul>
            </section>
          )}

          <section className="lp-section" aria-labelledby="cat-related-title">
            <div className="lp-head">
              <p className="lp-kicker">Related categories</p>
              <h2 id="cat-related-title">More from the nursery</h2>
            </div>
            <ul className="lp-cats">
              {page.related.map((s) => {
                const cat = CATALOGUE_INDEX.find((g) => g.slug === s);
                const RelIcon = CATEGORY_ICONS[s] || Leaf;
                return cat && (
                  <li key={s}>
                    <a className="lp-cat" href={categoryPath(s)}>
                      <span className="lp-cat-icon" aria-hidden="true"><RelIcon size={20} strokeWidth={1.9} /></span>
                      <span className="lp-cat-name">{cat.title}</span>
                      <span className="lp-cat-count">{cat.count} plants</span>
                      <ArrowRight className="lp-cat-go" size={16} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <a className="lp-textlink" href="/plants/">Browse the full plant catalogue <ArrowRight size={16} aria-hidden="true" /></a>
          </section>

          {/* where to see and buy them */}
          <section className="lp-section" aria-labelledby="cat-visit-title">
            <div className="lp-head">
              <p className="lp-kicker">Visit</p>
              <h2 id="cat-visit-title">Buy {index.title.toLowerCase()} at our nurseries</h2>
              <p>See the plants in person, plan a bulk order or ask about <a href="/services/">landscaping, plant supply and installation</a>.</p>
            </div>
            <div className="cat-branches">
              {LOCATIONS.map((l) => (
                <a key={l.key} className="lp-other" href={l.path}>
                  <span className="lp-other-icon" aria-hidden="true"><MapPin size={20} /></span>
                  <span className="lp-other-text"><small>{l.headquarters ? 'Headquarters' : 'Nursery'}</small><strong>{l.cardTitle}</strong>{formatAddress(l, { country: false })}</span>
                  <span className="lp-other-go">Explore <ArrowRight size={16} aria-hidden="true" /></span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <VineDivider variant="ramp" id={`cat-${slug}-faq`} from="#F7F3EA" to="#eef3e4" />
        <Faq
          id={`faq-${slug}`}
          items={page.faqs}
          title={<>Frequently Asked <em>Questions</em></>}
          lede={`Quick answers about ${index.title.toLowerCase()} at SABSN.`}
        />
      </main>

      <Suspense fallback={<div style={{ minHeight: 460, background: '#0f2d1b' }} aria-hidden="true" />}>
        <Footer />
      </Suspense>
      <WhatsAppButton />
    </div>
  );
}
