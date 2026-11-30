# SABSN SEO deployment guide (Hostinger)

## 1. Build

```sh
npm install        # only if node_modules is missing
npm run build      # writes dist/
```

Optional analytics: create `.env.production` with `VITE_GA4_ID=G-XXXXXXX` (the real ID from GA4) **before** building.
Without it, no analytics code runs.

## 2. Upload to sabsn.com

Replace the contents of the site's `public_html` with the contents of `dist/`, **including the hidden `.htaccess`**.
It carries the host redirects, the category redirects, the 404 page and caching.

The same document root serves `www.sabsn.com`, so the `www` redirect works as soon as the new `.htaccess` is live.

## 3. Retire the staging host (sabsn.shmtech.in)

It currently serves an older copy of the site. Do one of these:
- **Recommended:** in hPanel, set a 301 redirect for `sabsn.shmtech.in` → `https://sabsn.com` (keep the path).
- Or upload the same `dist/`: its `.htaccess` sends any request on that host to the same path on `https://sabsn.com`.

Don't leave it serving pages. Each would be a duplicate of the live site.

## 4. Google Search Console

1. Add a **URL-prefix** property `https://sabsn.com/` and choose *HTML tag*. The tag
   (`iHP5WbNkWopOmBzmMDUeEx9T4KTz3tgK6p8ioybcPWQ`) is already on every page, so click **Verify**.
   For a **Domain** property instead, add a DNS TXT record with the value
   `google-site-verification=iHP5WbNkWopOmBzmMDUeEx9T4KTz3tgK6p8ioybcPWQ`.
2. Sitemaps → submit `https://sabsn.com/sitemap.xml`.
3. URL Inspection → request indexing for `/`, both branch pages and the eight category pages.
4. If `sabsn.shmtech.in` was verified, use *Change of address* only if it was a full Domain property. Otherwise the
   301s are enough.

Keep the verification meta tag in `index.html`. Removing it un-verifies the property.

## 5. After deploy

Run the commands in `SEO_VALIDATION_CHECKLIST.md`.

## Where to change things later

| What | File |
|---|---|
| Domain | `src/data/site.js` (`SITE_URL`) + `public/robots.txt` + the host rule in `public/.htaccess` |
| Phones, email, hours text, social profiles | `src/data/site.js` |
| Branch address, phone, hours, coordinates, photos | `src/data/locations.js` |
| Page titles / descriptions | `src/data/routes.js` |
| Category page copy and FAQs | `src/data/categoryPages.js` |
| Plants | `src/data/plantCatalogue.json` |
| Static HTML and structured data | `seo/build-seo.js` |

A new page needs a route in `routes.js`, a component in `Root.jsx` and a static-content function in
`seo/build-seo.js`. It then appears in the sitemap automatically.
