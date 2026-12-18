import { ArrowRight, type LucideIcon } from 'lucide-react'
import type { MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'light' | 'dark' | 'ghostLight'

const base =
  'group relative inline-flex min-h-[48px] items-center justify-center gap-3 overflow-hidden rounded-full px-5 text-[12px] font-semibold uppercase tracking-[0.1em] sm:px-6 sm:text-[13px] sm:tracking-[0.12em] transition-colors duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

// fill = the sweep layer colour; text = resting/hover text colours
const variants: Record<Variant, { shell: string; fill: string }> = {
  primary: {
    shell: 'bg-kiwiBlue text-white focus-visible:outline-kiwiBlue',
    fill: 'bg-kiwiBlue-deep',
  },
  light: {
    shell: 'bg-white text-ink hover:text-white focus-visible:outline-white',
    fill: 'bg-kiwiBlue',
  },
  dark: {
    shell: 'border border-ink/80 text-ink hover:text-white focus-visible:outline-ink',
    fill: 'bg-ink',
  },
  ghostLight: {
    shell: 'border border-white/70 text-white hover:text-ink focus-visible:outline-white',
    fill: 'bg-white',
  },
}

type Common = {
  children: ReactNode
  variant?: Variant
  icon?: LucideIcon | null
  className?: string
}

type Props = Common &
  (
    | { to: string; href?: never; onClick?: never; type?: never; download?: never }
    | { href: string; to?: never; onClick?: MouseEventHandler; type?: never; download?: boolean }
    | { onClick?: MouseEventHandler; type?: 'button' | 'submit'; to?: never; href?: never; download?: never; disabled?: boolean }
  )

/** Hover: background sweeps in from the left, arrow nudges right 4px. */
export default function Button(props: Props) {
  const { children, variant = 'primary', icon: Icon = ArrowRight, className = '' } = props
  const v = variants[variant]
  const cls = `${base} ${v.shell} ${className}`
  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none ${v.fill}`}
      />
      <span className="relative">{children}</span>
      {Icon && (
        <Icon
          aria-hidden
          className="relative h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
          strokeWidth={1.75}
        />
      )}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        {inner}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    const external = /^https?:/.test(props.href)
    return (
      <a
        href={props.href}
        className={cls}
        onClick={props.onClick}
        download={props.download || undefined}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  }
  const bp = props as { onClick?: MouseEventHandler; type?: 'button' | 'submit'; disabled?: boolean }
  return (
    <button type={bp.type ?? 'button'} onClick={bp.onClick} disabled={bp.disabled} className={`${cls} disabled:opacity-60`}>
      {inner}
    </button>
  )
}

/** Quiet text link with underline that draws on hover (Hindware-style). */
export function TextLink({
  children,
  onClick,
  href,
  className = '',
  tone = 'dark',
}: {
  children: ReactNode
  onClick?: MouseEventHandler
  href?: string
  className?: string
  tone?: 'dark' | 'light'
}) {
  const cls = `group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] ${
    tone === 'light' ? 'text-white' : 'text-ink'
  } ${className}`
  const content = (
    <>
      <span className="relative">
        {children}
        <span
          aria-hidden
          className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 transition-transform duration-300 ease-out group-hover:scale-x-0 ${
            tone === 'light' ? 'bg-white' : 'bg-ink'
          }`}
        />
      </span>
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" strokeWidth={1.75} />
    </>
  )
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {content}
    </button>
  )
}
