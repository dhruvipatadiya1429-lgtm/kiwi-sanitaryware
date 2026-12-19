// Auto-generated from the supplied Kiwi logo PDF (vector). Do not hand-edit paths.
// tone="dark": black wordmark (light backgrounds). tone="light": white wordmark (photos / dark bands).
import { BLUE, INK, WORDMARK } from './logoPaths'

type Props = { tone?: 'dark' | 'light'; className?: string; title?: string; markOnly?: boolean }


export default function Logo({ tone = 'dark', className = '', title = 'Kiwi Sanitaryware', markOnly = false }: Props) {
  const inkFill = tone === 'light' ? '#FFFFFF' : '#141414'
  return (
    <svg
      viewBox={markOnly ? '150 432 236 178' : '150 420 792 258'}
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {INK.map((d, i) => (
        <path key={`i${i}`} d={d} fill={inkFill} />
      ))}
      {BLUE.map((d, i) => (
        <path key={`b${i}`} d={d} fill="#2B5DAB" />
      ))}
      {!markOnly &&
        WORDMARK.map((d, i) => (
          // "SANITARYWARE" is blue on light grounds, white on dark (as in the catalogue)
          <path key={`w${i}`} d={d} fill={tone === 'light' ? '#FFFFFF' : '#2B5DAB'} />
        ))}
    </svg>
  )
}
