import { useEffect } from 'react'

const DEFAULT = 'Kiwi Sanitaryware — Signature Collection One-Piece Closets | Made in Bharat'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Kiwi Sanitaryware` : DEFAULT
  }, [title])
}
