/**
 * Signature Collection — One-Piece Closets.
 * Source: Kiwi Signature Collection catalogue. Edit freely; the homepage grid,
 * /collection page, filters, badges and structured data all read from here.
 *
 * Photos live in src/assets/products/<slug>.jpg (slug = e.g. "k104x-vega").
 * Keep this file free of imports: the build config reads it too.
 */
export type FlushType = 'Wash Down' | 'Rimless Wash Down, Syphonic'
export type TrapType = 'S-Trap' | 'P-Trap'

export interface Product {
  slug: string
  /** Model code as printed, e.g. "K 104X" */
  code: string
  name: string
  /** Length × Width × Height in millimetres */
  dimensions: { l: number; w: number; h: number }
  /** Trap options exactly as specified, e.g. "S-Trap 225 / P-Trap 180" */
  trap: string
  flush: FlushType
}

const p = (code: string, name: string, l: number, w: number, h: number, trap: string, flush: FlushType = 'Wash Down'): Product => ({
  slug: `${code.replace(/\s+/g, '').toLowerCase()}-${name.toLowerCase()}`,
  code,
  name,
  dimensions: { l, w, h },
  trap,
  flush,
})

export const products: Product[] = [
  p('K 102X', 'Combo', 650, 350, 720, 'S-Trap 225 / P-Trap 180', 'Rimless Wash Down, Syphonic'),
  p('K 103X', 'Recto', 650, 350, 720, 'S-Trap 225'),
  p('K 104X', 'Vega', 680, 355, 730, 'S-Trap 225'),
  p('K 105X', 'Europa', 670, 360, 715, 'S-Trap 225'),
  p('K 106X', 'Belino', 630, 355, 705, 'S-Trap 100/225/300'),
  p('K 109X', 'Crystal', 655, 355, 730, 'S-Trap 225'),
  p('K 110X', 'Lava', 635, 360, 720, 'S-Trap 225'),
  p('K 111X', 'Diamond', 640, 350, 700, 'S-Trap 225'),
  p('K 112X', 'Nexa', 670, 370, 730, 'S-Trap 225/300'),
  p('K 119X', 'Sigma', 635, 350, 720, 'S-Trap 225'),
  p('K 120X', 'Lito', 660, 380, 730, 'S-Trap 225'),
  p('K 154X', 'Stylo', 640, 365, 725, 'S-Trap 225/300'),
  p('K 157X', 'Breeze', 660, 360, 750, 'S-Trap 225'),
  p('K 159X', 'Lovel', 635, 360, 735, 'S-Trap 225'),
  p('K 160X', 'Creature', 645, 365, 735, 'S-Trap 225'),
]

export const formatSize = ({ l, w, h }: Product['dimensions']) => `${l} × ${w} × ${h} mm`

/** "K 104X" -> "K104X" */
export const compactCode = (code: string) => code.replace(/\s+/g, '')

export const productAlt = (pr: Product) =>
  `Kiwi ${compactCode(pr.code)} ${pr.name} one-piece ${pr.flush.toLowerCase().replace('wash down', 'wash-down')} closet, white ceramic`

/* ── trap parsing: "S-Trap 100/225/300 / P-Trap 180" → [{S,100},{S,225},…,{P,180}] ── */
export interface TrapOption {
  type: TrapType
  size: number
}
export const trapOptionsOf = (pr: Product): TrapOption[] =>
  [...pr.trap.matchAll(/([SP])-Trap\s+([\d/]+)/g)].flatMap(([, t, sizes]) =>
    sizes.split('/').map((s) => ({ type: `${t}-Trap` as TrapType, size: Number(s) })),
  )

export const trapTypes: TrapType[] = ['S-Trap', 'P-Trap']
export const trapSizes = [100, 180, 225, 300] as const

export const matchesTrap = (pr: Product, type: TrapType | null, size: number | null) =>
  trapOptionsOf(pr).some((o) => (!type || o.type === type) && (!size || o.size === size))

/**
 * Badges that actually tell the buyer something. Models with nothing distinctive get none.
 */
export const productTags = (pr: Product): string[] => {
  const tags: string[] = []
  const opts = trapOptionsOf(pr)
  if (pr.flush.startsWith('Rimless')) tags.push('Rimless')
  if (opts.some((o) => o.type === 'P-Trap')) tags.push('P-Trap option')
  if (opts.filter((o) => o.type === 'S-Trap').length > 1) tags.push('Multi-trap')
  return tags
}
