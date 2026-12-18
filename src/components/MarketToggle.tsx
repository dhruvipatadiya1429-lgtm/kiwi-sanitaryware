import { useSiteState, type Market } from '../lib/SiteState'

/** India / Export preference. Stored locally and sent with enquiries. */
export default function MarketToggle({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const { market, setMarket } = useSiteState()
  const options: Market[] = ['India', 'Export']
  return (
    <div role="radiogroup" aria-label="Market" className={`inline-flex rounded-full p-0.5 ${tone === 'light' ? 'bg-white/15' : 'bg-ink/[0.06]'} ${className}`}>
      {options.map((o) => {
        const active = market === o
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMarket(o)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.08em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-kiwiBlue ${
              active
                ? tone === 'light'
                  ? 'bg-white text-ink'
                  : 'bg-ink text-white'
                : tone === 'light'
                  ? 'text-white/85 hover:text-white'
                  : 'text-ink-soft hover:text-ink'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}
