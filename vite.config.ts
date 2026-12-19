import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { imagetools } from 'vite-imagetools'
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE, SITE_URL, isSet } from './src/config.ts'
import { compactCode, products } from './src/data/products.ts'
import { introBody, introHead } from './src/intro/introHtml.ts'

/**
 * Writes absolute URLs (og:image, canonical) and JSON-LD into the static
 * index.html, so crawlers and link previews see them without running JS.
 */
function seo(): Plugin {
  const site = SITE_URL.replace(/\/$/, '')
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site}/#organization`,
    name: 'Kiwi Sanitaryware',
    url: site,
    logo: `${site}/favicon.svg`,
    slogan: 'Art In Every Curve.',
    email: EMAIL,
    ...(isSet(PHONE) ? { telephone: PHONE } : {}),
    sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
  }
  const productList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Kiwi Signature Collection — One-Piece Closets',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: `Kiwi ${p.code} ${p.name} One-Piece Closet`,
        model: p.code,
        sku: compactCode(p.code),
        mpn: compactCode(p.code),
        category: 'One-Piece Closet',
        material: 'Ceramic',
        color: 'White',
        image: `${site}/products/${p.slug}.jpg`,
        description: `${p.flush} one-piece closet. ${p.trap}. Size ${p.dimensions.l} × ${p.dimensions.w} × ${p.dimensions.h} mm.`,
        brand: { '@type': 'Brand', name: 'Kiwi' },
        manufacturer: { '@id': `${site}/#organization` },
        depth: { '@type': 'QuantitativeValue', value: p.dimensions.l, unitCode: 'MMT' },
        width: { '@type': 'QuantitativeValue', value: p.dimensions.w, unitCode: 'MMT' },
        height: { '@type': 'QuantitativeValue', value: p.dimensions.h, unitCode: 'MMT' },
      },
    })),
  }
  const ld = (o: object) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`
  return {
    name: 'kiwi-seo',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', site).replace('</head>', `    ${ld(organization)}\n    ${ld(productList)}\n  </head>`)
    },
  }
}

/** Injects the loading intro (logo animation) so it shows before any JavaScript loads. */
function intro(): Plugin {
  return {
    name: 'kiwi-intro',
    transformIndexHtml(html) {
      return html.replace('</head>', `    ${introHead}\n  </head>`).replace('<body>', `<body>\n    ${introBody}`)
    },
  }
}

export default defineConfig({
  plugins: [react(), imagetools(), seo(), intro()],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
})
