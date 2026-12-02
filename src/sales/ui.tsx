import type { ReactNode } from 'react'

type CtaProps = {
  href: string
  children: ReactNode
  variant?: 'volt' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  arrow?: boolean
}

const ctaVariants = {
  volt: 'bg-volt text-bg shadow-[0_12px_32px_-12px_rgb(212_255_58/0.55)] hover:brightness-105',
  ghost: 'text-fg ring-1 ring-line-strong ring-inset hover:bg-white/[0.06]',
}
const ctaSizes = {
  sm: 'h-10 px-4 text-sm gap-1.5',
  md: 'h-12 px-6 text-[15px] gap-2',
  lg: 'h-14 px-7 text-base gap-2.5',
}

/** Pill call-to-action. External links open in a new tab. */
export function Cta({ href, children, variant = 'volt', size = 'md', className = '', arrow = false }: CtaProps) {
  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex shrink-0 items-center justify-center rounded-full font-bold tracking-[-0.01em] whitespace-nowrap transition-[transform,filter,background-color] duration-150 ease-out-expo select-none active:scale-[0.97] ${ctaVariants[variant]} ${ctaSizes[size]} ${className}`}
    >
      {children}
      {arrow && (
        <span aria-hidden className="transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5">
          <ArrowIcon />
        </span>
      )}
    </a>
  )
}

export function SectionHead({ eyebrow, title, intro, center = false }: { eyebrow: string; title: ReactNode; intro?: ReactNode; center?: boolean }) {
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${center ? 'mx-auto items-center text-center' : ''}`}>
      <p className="text-xs font-bold tracking-[0.18em] text-volt uppercase">{eyebrow}</p>
      <h2 className="text-h2 font-extrabold tracking-[-0.04em] text-balance">{title}</h2>
      {intro && <p className="max-w-2xl text-lg leading-relaxed text-pretty text-fg-2">{intro}</p>}
    </div>
  )
}

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-page px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      {children}
    </section>
  )
}

/** "H" monogram (no photo: the only one I have shows other people too). */
export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center rounded-[30%] bg-volt font-black tracking-[-0.06em] text-bg"
      style={{ width: size, height: size, fontSize: size * 0.5 }}
    >
      H
    </span>
  )
}

export function ArrowIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function YouTubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.75 15.1V8.9L15.5 12l-5.75 3.1Z" />
    </svg>
  )
}

export function MailIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63V21h-4V9.75Z" />
    </svg>
  )
}

export function ScissorsIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
    </svg>
  )
}
