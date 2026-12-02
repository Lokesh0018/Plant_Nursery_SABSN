import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import { ROUTES, headBlock, pageShell, SHELL_STYLE, sitemapXml } from './seo/build-seo.js'

const BACKSLASH = String.fromCharCode(92)

// The plant catalogue carries review notes for each image (reviewReason, identityStatus, maturity, ...)
// that the site never shows. Keep only the image fields the Plants page reads, so they stay out of the bundle.
const CATALOGUE_IMAGE_FIELDS = ['label', 'growthForm', 'cellAspectRatio']
function slimPlantCatalogue() {
  return {
    name: 'slim-plant-catalogue',
    enforce: 'pre',
    transform(code, id) {
      if (!id.split('?')[0].endsWith('plantCatalogue.json')) return null
      const groups = JSON.parse(code)
      for (const group of groups) {
        for (const item of group.items) {
          const ip = item.imagePresentation
          if (!ip) continue
          item.imagePresentation = Object.fromEntries(CATALOGUE_IMAGE_FIELDS.filter((k) => k in ip).map((k) => [k, ip[k]]))
        }
      }
      return { code: JSON.stringify(groups), map: null }
    },
  }
}

// `virtual:plant-index`: each catalogue category's slug, title and plant count, a few hundred bytes. The Plants
// page header, filter chips and counts read this, so the full catalogue (a separate chunk) is only needed for the grid.
const PLANT_INDEX_ID = 'virtual:plant-index'
function plantIndex() {
  const file = new URL('./src/data/plantCatalogue.json', import.meta.url)
  return {
    name: 'plant-index',
    resolveId(id) { return id === PLANT_INDEX_ID ? '\0' + PLANT_INDEX_ID : null },
    load(id) {
      if (id !== '\0' + PLANT_INDEX_ID) return null
      this.addWatchFile(file.pathname.replace(/^\/([A-Za-z]:)/, '$1'))
      const groups = JSON.parse(readFileSync(file, 'utf8'))
      const index = groups.map((g) => ({ slug: g.slug, title: g.title, count: g.items.length }))
      return `export default ${JSON.stringify(index)}`
    },
  }
}

// Static SEO for every page. index.html carries the home page's head between the <!-- seo:start/end --> markers
// (title, description, canonical, Open Graph, Twitter, JSON-LD). After the build, each other route gets its own
// dist/<route>/index.html with its own head, every page (home included) gets its key content as plain HTML inside
// #root (React replaces it on start), and the build writes a real 404.html and sitemap.xml. All of it comes from src/data (see seo/build-seo.js).
const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/
// the home page's loading screen and hero preloads: stripped from every other page's copy (they only run on /)
const HOME_ONLY = /\s*<!-- (boot-loader|hero-preload):start -->[\s\S]*?<!-- \1:end -->/g
const seoBlock = (route, opts) => `<!-- seo:start -->
${headBlock(route, opts)}
    <!-- seo:end -->`
function seoPages() {
  let outDir = 'dist'
  return {
    name: 'seo-pages',
    configResolved(config) { outDir = config.build.outDir },
    transformIndexHtml(html) {
      return html.replace(SEO_BLOCK, seoBlock(ROUTES[0]))
    },
    closeBundle() {
      const indexFile = join(outDir, 'index.html')
      let html
      try { html = readFileSync(indexFile, 'utf8') } catch { return } // not a client build
      // the page's static content inside #root, with the few lines of CSS it needs
      const withShell = (page, route) => {
        const shell = pageShell(route)
        if (!shell) return page
        if (!page.includes('<div id="root"></div>')) throw new Error(`seo-pages: no empty #root to fill for ${route.path}`)
        return page.replace('</head>', `    ${SHELL_STYLE}
  </head>`).replace('<div id="root"></div>', `<div id="root">${shell}</div>`)
      }
      for (const route of ROUTES.slice(1)) {
        const page = withShell(html.replace(SEO_BLOCK, seoBlock(route)).replace(HOME_ONLY, ''), route)
        const dir = join(outDir, route.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), page)
      }
      // the home page last: the other pages above are copies of the untouched build output
      writeFileSync(indexFile, withShell(html, ROUTES[0]))
      const notFound = { path: '/404/', title: 'Page not found | SABSN – Sri Ayyappa Bala Sai Nursery', description: 'This page could not be found. Browse the SABSN plant catalogue, our nursery locations or contact the nursery.' }
      writeFileSync(join(outDir, '404.html'), html.replace(SEO_BLOCK, seoBlock(notFound, { noindex: true })).replace(HOME_ONLY, ''))
      writeFileSync(join(outDir, 'sitemap.xml'), sitemapXml(new Date().toISOString().slice(0, 10)))
    },
  }
}

// Content-Security-Policy hashes. The CSP in public/.htaccess and public/_headers allows inline scripts only by
// SHA-256 hash, written as __CSP_SCRIPT_HASHES__. After the pages are built, every executable inline <script> in
// every built HTML file is hashed and the placeholder replaced, so editing an inline script can never leave a
// stale hash behind. JSON-LD (<script type="application/ld+json">) is data, not script, and CSP ignores it.
const CSP_PLACEHOLDER = '__CSP_SCRIPT_HASHES__'
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    if (e.isDirectory()) return htmlFiles(p)
    return e.name.endsWith('.html') ? [p] : []
  })
}
function cspHashes() {
  let outDir = 'dist'
  return {
    name: 'csp-hashes',
    enforce: 'post',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle: {
      order: 'post',
      handler() {
        if (!existsSync(join(outDir, 'index.html'))) return // not a client build
        const hashes = new Set()
        for (const file of htmlFiles(outDir)) {
          for (const [, attrs, body] of readFileSync(file, 'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
            if (/\bsrc\s*=/i.test(attrs)) continue
            const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1]?.toLowerCase()
            if (type && !['module', 'text/javascript', 'application/javascript'].includes(type)) continue
            hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`)
          }
        }
        const value = [...hashes].sort().join(' ')
        for (const name of ['.htaccess', '_headers']) {
          const file = join(outDir, name)
          if (!existsSync(file)) continue
          const text = readFileSync(file, 'utf8')
          if (!text.includes(CSP_PLACEHOLDER)) throw new Error(`csp-hashes: ${CSP_PLACEHOLDER} missing from ${name}`)
          writeFileSync(file, text.split(CSP_PLACEHOLDER).join(value))
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), slimPlantCatalogue(), plantIndex(), seoPages(), cspHashes()],
  build: {
    target: 'es2020', // no legacy transforms; every supported browser handles this natively
    rollupOptions: {
      output: {
        // vendor code in its own hashed chunks so it stays cached across app deploys
        manualChunks(id) {
          const path = id.split(BACKSLASH).join('/')
          if (!path.includes('/node_modules/')) return undefined
          if (
            path.includes('/node_modules/react/') ||
            path.includes('/node_modules/react-dom/') ||
            path.includes('/node_modules/scheduler/')
          ) return 'react'
          if (path.includes('/node_modules/gsap/')) return 'gsap'
          return 'vendor'
        },
      },
    },
  },
})
