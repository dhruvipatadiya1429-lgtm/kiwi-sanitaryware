/**
 * Image registry. Every image in src/assets is converted at build time to
 * responsive WebP (with a JPG/PNG fallback) plus a tiny inline blur placeholder.
 *
 * Drop files into the folders and they're picked up automatically:
 *   src/assets/hero/            slide-*.jpg, optional hero.mp4
 *   src/assets/products/        <slug>.jpg  (e.g. k104x-vega.jpg)
 *   src/assets/site/            fixed site images
 *   src/assets/about/           any photo → shown in the About section
 *   src/assets/social/          Instagram tiles (section hidden when empty)
 *   src/assets/certifications/  logos (row hidden when empty)
 *   src/assets/trade.jpg        "For Architects & Dealers" tile
 */
export type Picture = {
  /** "/src/assets/products/k104x-vega.jpg" */
  key: string
  /** file name without extension, e.g. "k104x-vega" */
  name: string
  srcSet: string
  fallback: string
  lqip?: string
}

type UrlMap = Record<string, string>

// Vite needs literal globs, so each group is spelled out.
const lqip = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=24&format=webp&quality=35&inline', import: 'default' }) as UrlMap

const groups: [UrlMap, UrlMap][] = [
  [
    import.meta.glob('/src/assets/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=768;1280;1920;2400&format=webp&quality=78&as=srcset', import: 'default' }) as UrlMap,
    import.meta.glob('/src/assets/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=1920&format=jpg&quality=78', import: 'default' }) as UrlMap,
  ],
  [
    import.meta.glob('/src/assets/products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=400;800&format=webp&quality=80&as=srcset', import: 'default' }) as UrlMap,
    import.meta.glob('/src/assets/products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=800&format=jpg&quality=80', import: 'default' }) as UrlMap,
  ],
  [
    import.meta.glob(['/src/assets/site/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', '/src/assets/about/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', '/src/assets/trade.{jpg,jpeg,png,webp,JPG,JPEG,PNG}'], { eager: true, query: '?w=640;1024;1600&format=webp&quality=78&as=srcset', import: 'default' }) as UrlMap,
    import.meta.glob(['/src/assets/site/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', '/src/assets/about/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', '/src/assets/trade.{jpg,jpeg,png,webp,JPG,JPEG,PNG}'], { eager: true, query: '?w=1600&format=jpg&quality=78', import: 'default' }) as UrlMap,
  ],
  [
    import.meta.glob('/src/assets/social/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=320;640&format=webp&quality=75&as=srcset', import: 'default' }) as UrlMap,
    import.meta.glob('/src/assets/social/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?w=640&format=jpg&quality=75', import: 'default' }) as UrlMap,
  ],
  [
    // logos keep transparency: PNG fallback, no blur placeholder needed
    import.meta.glob('/src/assets/certifications/*.{png,webp,jpg,jpeg,PNG,JPG}', { eager: true, query: '?w=160;320&format=webp&as=srcset', import: 'default' }) as UrlMap,
    import.meta.glob('/src/assets/certifications/*.{png,webp,jpg,jpeg,PNG,JPG}', { eager: true, query: '?w=320&format=png', import: 'default' }) as UrlMap,
  ],
]

const registry: Record<string, Picture> = {}
for (const [srcsets, fallbacks] of groups) {
  for (const key of Object.keys(srcsets)) {
    const file = key.split('/').pop() ?? key
    registry[key] = {
      key,
      name: file.replace(/\.[^.]+$/, ''),
      srcSet: srcsets[key],
      fallback: fallbacks[key],
      lqip: key.includes('/certifications/') ? undefined : lqip[key],
    }
  }
}

const byKey = (a: Picture, b: Picture) => a.key.localeCompare(b.key, undefined, { numeric: true })

/** Find by path without extension, e.g. findImage('products/k104x-vega') or findImage('trade') */
export const findImage = (pathNoExt: string): Picture | undefined =>
  Object.values(registry).find((p) => p.key.replace(/\.[^.]+$/, '') === `/src/assets/${pathNoExt}`)

/** All images in a folder, in file-name order */
export const imagesIn = (folder: string): Picture[] =>
  Object.values(registry)
    .filter((p) => p.key.startsWith(`/src/assets/${folder}/`))
    .sort(byKey)

/** Optional hero video: src/assets/hero/hero.mp4 */
const videos = import.meta.glob('/src/assets/hero/hero.mp4', { eager: true, query: '?url', import: 'default' }) as UrlMap
export const heroVideo: string | undefined = videos['/src/assets/hero/hero.mp4']
