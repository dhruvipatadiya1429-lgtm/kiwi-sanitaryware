import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useSmoothScroll } from './SmoothScroll'

export type Market = 'India' | 'Export'

export const SUBJECTS = ['Product enquiry', 'Dealer enquiry', 'Become a dealer', 'Architect / project', 'Service request', 'Other'] as const
export type Subject = (typeof SUBJECTS)[number]

export type EnquiryDraft = { subject?: Subject; message?: string; city?: string }

type Ctx = {
  market: Market
  setMarket: (m: Market) => void
  /** Values pre-filled into the enquiry form (consumed once) */
  draft: EnquiryDraft | null
  /** Pre-fill the enquiry form and scroll to it */
  startEnquiry: (message: string, opts?: Omit<EnquiryDraft, 'message'>) => void
  /** Pre-fill without scrolling (e.g. on page load) */
  prefillEnquiry: (draft: EnquiryDraft) => void
  clearDraft: () => void
}

const SiteStateContext = createContext<Ctx | null>(null)
const KEY = 'kiwi-market'

export function SiteStateProvider({ children }: { children: ReactNode }) {
  const { goTo } = useSmoothScroll()
  const [market, setMarketState] = useState<Market>('India')
  const [draft, setDraft] = useState<EnquiryDraft | null>(null)

  // read the saved choice after hydration (keeps pre-rendered HTML consistent)
  useEffect(() => {
    if (localStorage.getItem(KEY) === 'Export') setMarketState('Export')
  }, [])
  const setMarket = useCallback((m: Market) => {
    setMarketState(m)
    localStorage.setItem(KEY, m)
  }, [])

  const startEnquiry = useCallback(
    (message: string, opts: Omit<EnquiryDraft, 'message'> = {}) => {
      setDraft({ subject: 'Product enquiry', ...opts, message })
      goTo('#enquiry')
    },
    [goTo],
  )
  const prefillEnquiry = useCallback((d: EnquiryDraft) => setDraft(d), [])
  const clearDraft = useCallback(() => setDraft(null), [])

  return (
    <SiteStateContext.Provider value={{ market, setMarket, draft, startEnquiry, prefillEnquiry, clearDraft }}>
      {children}
    </SiteStateContext.Provider>
  )
}

export function useSiteState() {
  const ctx = useContext(SiteStateContext)
  if (!ctx) throw new Error('useSiteState must be used inside SiteStateProvider')
  return ctx
}
