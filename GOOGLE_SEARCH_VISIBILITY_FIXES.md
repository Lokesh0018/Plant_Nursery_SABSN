# Google search visibility fixes

Deployed to https://sabsn.com on 30 Nov 2026. Earlier fixes from the same day are detailed in `SEO_IMPLEMENTATION_REPORT.md`.

## Fixed in code (and deployed)

| Issue | Fix | File |
|---|---|---|
| Canonicals, `og:url`, JSON-LD and sitemap pointed to `sabsn.shmtech.in` | `SITE_URL = 'https://sabsn.com'`; `robots.txt` sitemap line | `src/data/site.js`, `public/robots.txt` |
| `www` served a duplicate site | 301 `www.sabsn.com` (and `sabsn.shmtech.in`, if this build is served there) → `https://sabsn.com` | `public/.htaccess` |
| 7 of 9 pages had an empty `#root` | Static HTML of each page's own content for all 17 URLs, replaced by React on start (same content, no cloaking) | `seo/build-seo.js`, `vite.config.js` |
| No category URLs | 8 category landing pages, in sitemap and internal links | `src/data/categoryPages.js`, `src/pages/CategoryPage.jsx` |
| Home `<title>` lacked the business name | `Sri Ayyappa Bala Sai Nursery (SABSN) \| Plant Nursery` | `src/data/routes.js` |
| No site-name signal for "SABSN" | `WebSite.name` "Sri Ayyappa Bala Sai Nursery", `alternateName` ["SABSN", "SABSN Plant Nursery"]; `og:site_name` matches | `seo/build-seo.js` |
| Organization description too narrow | Business description as supplied; `alternateName` list; `image` | `seo/build-seo.js` |
| No WebPage entities | `WebPage` (`AboutPage`, `ContactPage`) on every non-collection page, linked to the WebSite, the business or branch (`about`) and the breadcrumb | `seo/build-seo.js` |
| Social profiles not linked | Instagram in `Organization.sameAs`; LinkedIn in `Person.sameAs` | `src/data/site.js`, `seo/build-seo.js` |
| Mis-encoded plant names | Fixed in the catalogue data | `src/data/plantCatalogue.json` |
| Ownership verification | Meta tag on every page and DNS TXT record at Hostinger | `index.html`, Hostinger DNS |

**Not changed on purpose:**
- **The visible home H1 ("Where Nature Finds Its Beauty.")** stays as it is. Putting the brand inside it would change
  the hero's design and GSAP entrance. The brand line is shown directly above the H1, and is in the title, the
  structured data and the static HTML.
- **No fabricated data:** no ratings, reviews, hours, Kadiyam phone or coordinates, awards or "wholesale" claim. The
  site does not state that it is a wholesaler, so that keyword was not added. Bulk orders are mentioned because the site states them.

## Requires hosting or domain access (not in this Hostinger account)

- **`sabsn.shmtech.in`: 301 every URL to `https://sabsn.com/` with the same path.** Without this, Google sees two
  copies of the site. Options are a hosting-panel redirect on that account, or uploading this build there (its
  `.htaccess` redirects that host).

## Requires Search Console

See `GOOGLE_SEARCH_CONSOLE_ACTIONS.md`.

## Requires Google Business Profile

- Claim or verify a profile for each branch:
  - Kadiyam: name "Sri Ayyappa Bala Sai Nursery (SABSN) – Kadiyam", Jakkampudi Nagar, Kadiyam, East Godavari, AP 533125.
  - Visakhapatnam: D. No. 7-23, Revallapalem Road, Srinivasa Nagar, Madhurawada, AP 530048.
- Website field: `https://sabsn.com/plant-nursery-rajahmundry/` and `https://sabsn.com/plant-nursery-visakhapatnam/`.
- Category: Plant nursery. Use the same phone number as the website, and add real photos.

## Off-site (owner)

- Put `https://sabsn.com` in the Instagram bio (`@_sabsn_nurseries_kadiyam`), and on LinkedIn, Facebook and WhatsApp Business.
- List the nursery, with the same name, address and phone, on reputable directories (Justdial, IndiaMART, Sulekha).

## Cannot be guaranteed by code

Indexing time, rankings, the site name Google chooses, sitelinks, rich results and the knowledge panel are all
Google's decisions. The code gives the right signals but cannot force any of them.

## Owner confirmations applied (30 Nov 2026, deployed)

- **Hours: open daily, 8 am – 8 pm, both nurseries.**
  - Updated on the site: footer, Contact page and its hours bar, the home Contact section, the visit badges and the
    "open now" logic (`src/hooks/useOpenStatus.js`).
  - Added as `openingHoursSpecification` on both GardenStore entities (`src/data/locations.js`).
  - Justdial already shows 8 am – 8 pm, so the listings now agree.
- **Email: `sabsnnursery@gmail.com` only.** The second spelling (`sabsnursery@`) was removed everywhere.
- **Kadiyam phone: `+91 98499 36169`** (the main line), now in the Kadiyam GardenStore data.
- **Map pin:** the link supplied (`17.816097, 83.355248`) is the Madhurawada / Visakhapatnam headquarters pin, which the
  site already uses. Kadiyam still has no pin of its own and keeps using its full address. Send a pin dropped at the
  Kadiyam nursery to add one.
- **The Facebook (@gardencontractor) and YouTube (@SriAyyappaBalaSaiNursery) results are not SABSN's.** They belong to
  same-named businesses, so they are not linked. This makes Google Business Profiles even more important: they are
  what will separate this nursery from the others in search.
- Still open: keep or remove "We also export plants all over the world" (About page).

## Google Business Profile: Madhurawada (edited 30 Nov 2026 with the owner's approval)

The profile is verified. Store code 01021650648670014669, D. No. 7-23, Revallapalem Road, Madhurawada 530048.

| Field | Before | After |
|---|---|---|
| Name | `Plant Nursery Madhuawada Visakhapatnam` (keyword name, misspelled) | `Sri Ayyappa Bala Sai Nursery`. Shown in Business Profile Manager; public Search/Maps may lag |
| Categories | Wholesale plant nursery | Wholesale plant nursery (primary) + Garden centre + Landscaper. "Plant nursery" was not offered in the category picker |
| Hours | Open 24 hours | Mon–Sun 08:00–20:00 (live: "Closes 8 PM") |
| Website | `https://sabsn.com/` | `https://sabsn.com/` (the owner wants the main site shown; the branch page was tried and reverted) |
| Phone | `098499 36169`: **NOT APPROVED** (misrepresentation policy), so no number was shown publicly | Re-submitted `+91 98499 36169`, pending Google review |

**To follow up:**
- Within a few days, check that the phone number is approved. If it is rejected again, Google support may ask for proof
  that the number belongs to the business: a phone bill, or the signboard showing the number.
- Add photos: storefront with the signboard, nursery beds and finished projects.

## Google Business Profile: Kadiyam (created 30 Nov 2026, **verification required**)

- Name `Sri Ayyappa Bala Sai Nursery`. Category: Wholesale plant nursery.
- Address: Jakkampudi Nagar, Kadiyam, Andhra Pradesh 533125. Phone +91 98499 36169. Website `https://sabsn.com/`.
- Store code 12729959462627059392.
- Google suggested "Ayyappa Sai Nursery Gardens, Canal Road, Kadiam". The owner confirmed it is a different business, so it was not claimed.
- **Pin:** Google's automatic placement at the centre of Kadiyam town, not the exact nursery spot. Fix it during or after verification.
- Delivery service areas: none set (no areas confirmed). Add them later if wanted.

**Owner actions:**
1. Business Profile Manager → Kadiyam → **Get verified** → **Submit a Business Video**. Record at the nursery in one
   continuous take: the road and nearby landmarks, the signboard, the plants and premises, and proof of management
   (keys, billing counter or business documents).
2. While verifying, or after, use **Edit profile → Location** to drag the pin onto the nursery.
3. After verification, add hours (Mon–Sun 8:00–20:00), the extra categories Garden centre and Landscaper, and photos.
   Then send the developer the pin's coordinates so the website's Kadiyam map uses them.
