import { ArrowRight } from 'lucide-react'
import { formatSize, productAlt, productTags, type Product } from '../data/products'
import { findImage } from '../lib/images'
import { useSiteState } from '../lib/SiteState'
import SmartImage from './SmartImage'

/**
 * Hover / keyboard focus: lift −6px, image scale 1.05, deeper shadow, arrow +4px,
 * flush-type line fades in (always visible on touch screens). 300ms ease-out.
 */
export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { startEnquiry } = useSiteState()
  const { code, name, trap, flush } = product
  const tags = productTags(product)

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-softGrey shadow-[0_1px_2px_rgba(20,20,20,0.04)] ring-kiwiBlue ring-offset-2 ring-offset-white transition-[transform,box-shadow] duration-300 ease-out focus-within:ring-2 hover:shadow-[0_24px_48px_-24px_rgba(20,20,20,0.35)] focus-within:shadow-[0_24px_48px_-24px_rgba(20,20,20,0.35)] motion-safe:hover:-translate-y-1.5 motion-safe:focus-within:-translate-y-1.5"
    >
      <div className="relative overflow-hidden">
        <SmartImage
          image={findImage(`products/${product.slug}`)}
          alt={productAlt(product)}
          ratio="4 / 5"
          sizes="(min-width: 1280px) 290px, (min-width: 768px) 30vw, 48vw"
          priority={priority}
          objectPosition="50% 100%"
          imgClassName="motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
        />
        {tags.length > 0 && (
          <ul className="absolute left-3 top-3 flex flex-wrap gap-1.5" aria-label="Features">
            {tags.map((t) => (
              <li key={t} className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink shadow-sm">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-kiwiBlue">{code}</p>
        <h3 className="mt-1 font-display text-xl font-normal leading-tight sm:text-2xl">{name}</h3>
        <dl className="mt-3 space-y-1 text-[12px] leading-snug text-ink-soft sm:text-[13px]">
          <div>
            <dt className="sr-only">Size (L × W × H)</dt>
            <dd>{formatSize(product.dimensions)}</dd>
          </div>
          <div>
            <dt className="sr-only">Trap</dt>
            <dd>{trap}</dd>
          </div>
          <div className="transition-opacity duration-300 ease-out [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100">
            <dt className="sr-only">Flush</dt>
            <dd className="text-ink">{flush}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => startEnquiry(`I'd like to know more about the ${code} ${name} one-piece closet.`, { subject: 'Product enquiry' })}
          className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink outline-none transition-colors hover:text-kiwiBlue focus-visible:text-kiwiBlue"
          aria-label={`Enquire about ${code} ${name}`}
        >
          Enquire
          <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 motion-safe:group-focus-within:translate-x-1" strokeWidth={2} />
        </button>
      </div>
    </article>
  )
}
