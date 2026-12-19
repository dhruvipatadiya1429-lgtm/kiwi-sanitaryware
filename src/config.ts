/**
 * ─────────────────────────────────────────────────────────────
 *  SWAPPABLE SITE VALUES — edit here, nowhere else.
 *  Anything left as '' is simply not shown on the site.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * Live address, no trailing slash. Used for og:image (link previews), canonical URL and structured data.
 * Currently the Netlify address, because kiwisanitaryware.in is not live yet.
 * When the real domain is connected in Netlify, change this to 'https://kiwisanitaryware.in' and redeploy.
 */
export const SITE_URL = 'https://spectacular-starlight-22432e.netlify.app'

/** Shown as written, e.g. '+91 98765 43210'. Leave '' to hide every phone row. */
export const PHONE = ''

/** Digits with country code, e.g. '919876543210'. Leave '' and WhatsApp opens its "choose a chat" screen. */
export const WHATSAPP = ''

export const EMAIL = 'marketing@kiwisanitaryware.in'

/** Free form endpoint from https://formspree.io, e.g. 'https://formspree.io/f/abcdwxyz'. */
export const FORMSPREE_ENDPOINT = ''

/** Served from /public/catalogue. Replace the PDF or point this at another URL. */
export const CATALOGUE_URL = '/catalogue/kiwi-signature-collection.pdf'
export const CATALOGUE_SIZE_LABEL = 'PDF · 4.3 MB'

export const INSTAGRAM_HANDLE = 'kiwisanitaryware'
export const INSTAGRAM_URL = 'https://www.instagram.com/kiwisanitaryware/'
export const FACEBOOK_URL = 'https://www.facebook.com/kiwisanitaryware'

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Kiwi Sanitaryware, I'd like to know more about your Signature Collection"

/**
 * ⚠ NEEDS CLIENT INPUT — the product warranty statement, exactly as Kiwi offers it,
 * e.g. 'Every Signature Collection closet carries a 10-year warranty on ceramic.'
 * Leave '' and the warranty line is not shown at all.
 */
export const WARRANTY_TEXT = ''

/**
 * Regions where authorized dealers are active, e.g. ['Gujarat', 'Maharashtra', 'Rajasthan'].
 * Leave [] and the dealer panel lists only the domestic / export markets.
 */
export const DEALER_REGIONS: string[] = []

/* ── helpers (no need to edit) ─────────────────────────────── */

/** True once a value has been filled in (ignores '' and old "[ADD …]" / "YOUR_" placeholders). */
export const isSet = (value: string) => {
  const v = value.trim()
  return v !== '' && !v.startsWith('[') && !v.includes('YOUR_')
}

export const whatsappLink = (message: string = WHATSAPP_DEFAULT_MESSAGE) => {
  const digits = WHATSAPP.replace(/\D/g, '')
  const text = encodeURIComponent(message)
  return isSet(WHATSAPP) && digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`
}

export const phoneHref = () => (isSet(PHONE) ? `tel:${PHONE.replace(/[^\d+]/g, '')}` : undefined)
