# SABSN SEO validation checklist

## Before deploy (local)

- [x] `npm run lint`: clean
- [x] `npm run build`: succeeds
- [x] `dist/sitemap.xml`: 17 URLs, all `https://sabsn.com/…/`, no query strings, no 404
- [x] `dist/robots.txt`: `Allow: /`, `Sitemap: https://sabsn.com/sitemap.xml`
- [x] Every `dist/**/index.html`: 1 title, 1 description, 1 canonical = its own URL, 1 H1 in the static HTML, valid JSON-LD
- [x] No duplicate titles or descriptions; no `sabsn.shmtech.in` anywhere in `dist`
- [x] `google-site-verification` meta on every page
- [x] Internal links and images in the static HTML all resolve
- [x] `404.html`: `noindex, follow`, no canonical
- [ ] Spot-check on a real phone: `/plants/fruit-plants/`, the footer, About page social links

## After deploy (run against production)

```sh
curl -sI https://sabsn.com/                                  # 200
curl -sI https://sabsn.com/plant-nursery-rajahmundry/        # 200
curl -sI https://sabsn.com/plant-nursery-visakhapatnam/      # 200
curl -sI https://sabsn.com/plants/indoor-plants/             # 200 (repeat for all 8)
curl -sI https://www.sabsn.com/plants/                       # 301 -> https://sabsn.com/plants/
curl -sI https://sabsn.shmtech.in/about/                     # 301 -> https://sabsn.com/about/
curl -sI "https://sabsn.com/plants/?category=fruit-plants"   # 301 -> https://sabsn.com/plants/fruit-plants/
curl -sI http://sabsn.com/                                   # 301 -> https://sabsn.com/
curl -sI https://sabsn.com/no-such-page/                     # 404
curl -s  https://sabsn.com/robots.txt                        # Sitemap: https://sabsn.com/sitemap.xml
curl -s  https://sabsn.com/ | grep -o '<link rel="canonical"[^>]*>'   # https://sabsn.com/
curl -s  https://sabsn.com/plants/fruit-plants/ | grep -c '<h1'       # 1
```

- [ ] Each redirect is a single 301 (no chains): `curl -sIL <url> | grep -E "^HTTP|^location"`
- [ ] Schema Markup Validator (validator.schema.org): home, a branch page, a category page, About. No errors
- [ ] Rich Results Test: no errors. FAQ rich results are not expected; Google restricts them
- [ ] Search Console: property verified; sitemap submitted and "Success"; URL Inspection on `/` and
      `/plants/fruit-plants/` shows the right canonical and rendered HTML
- [ ] PageSpeed Insights (mobile): home, `/plants/`, one category page, one branch page. Record LCP, INP, CLS
- [ ] If GA4 is enabled: Realtime shows `phone_click` and `whatsapp_click` after clicking them on the live site

Indexing, rankings and rich results cannot be confirmed by a build. Check Search Console after Google has recrawled.
