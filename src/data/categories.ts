/**
 * Collection categories shown in the mega-menu, footer and /collection.
 * Only the Signature Collection has live product data. The rest link to
 * an "Explore" placeholder page until their ranges are added.
 */
export interface Category {
  slug: string
  label: string
  /** Optional sub-label in menus */
  note?: string
  live: boolean
  href: string
}

export const categories: Category[] = [
  {
    slug: 'one-piece-closets',
    label: 'One-Piece Closets',
    note: 'Signature Collection',
    live: true,
    href: '/collection',
  },
  { slug: 'wash-basins', label: 'Wash Basins', live: false, href: '/collection/wash-basins' },
  { slug: 'wall-hung-wcs', label: 'Wall-Hung WCs', live: false, href: '/collection/wall-hung-wcs' },
  { slug: 'pedestals', label: 'Pedestals', live: false, href: '/collection/pedestals' },
  { slug: 'accessories', label: 'Accessories', live: false, href: '/collection/accessories' },
]

export const findCategory = (slug?: string) => categories.find((c) => c.slug === slug)
