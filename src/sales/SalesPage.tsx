import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { ClipWall } from './ClipWall'
import { EMAIL, IG_DM, INSTAGRAM_PROFILE, LINKEDIN, MAILTO, OFFER, fmtInt } from './content'
import { BuiltFor, Compare, Faq, FinalCta, Founder, HowItWorks, Numbers, Pricing, WhyVolume } from './sections'
import { StickyCta } from './StickyCta'
import { ArrowIcon, CheckIcon, Cta, InstagramIcon, Monogram, ScissorsIcon, YouTubeIcon } from './ui'

/** The sales page at /: short-form clipping, ~2,000 clips a month across ~5 pages, flat monthly price. */
export function SalesPage() {
  return (
    <>
      <main>
        <Hero />
        <BuiltFor />
        <Numbers />
        <WhyVolume />
        <HowItWorks />
        <Pricing />
        <Compare />
        <Founder />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta startId="hero-cta" endId="final-cta" />
    </>
  )
}

function Header() {
  return (
    <header className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-6">
      <a href="#top" className="flex items-center gap-2.5" aria-label="Hemant Mahato, short-form clipping">
        <Monogram size={34} />
        <span className="text-left leading-none">
          <span className="block text-[15px] font-extrabold tracking-[-0.02em]">Hemant Mahato</span>
          <span className="mt-0.5 block text-xs font-medium text-muted">Short-form clipping</span>
        </span>
      </a>
      <Cta href={IG_DM} size="sm" className="max-[359px]:hidden">
        Get free clips
      </Cta>
    </header>
  )
}

/** Staggered entrance: the hero tells the whole story in order, done in under 2 seconds. */
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

const PIPELINE: { icon: ReactNode; label: string }[] = [
  { icon: <PlayIcon />, label: 'Your videos' },
  { icon: <ScissorsIcon size={13} />, label: 'Clipped' },
  {
    icon: (
      <span className="flex gap-1">
        <InstagramIcon size={13} />
        <YouTubeIcon size={13} />
      </span>
    ),
    label: 'Posted daily',
  },
]

const PROMISES = ['No per-view fees', 'Month to month', 'Free samples first']

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col">
      <ClipWall />
      <Header />
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-6 px-5 pt-2 pb-24 text-center sm:gap-7">
        <ol aria-label="How it works, in short" className="flex items-center gap-1 max-[359px]:gap-0.5 sm:gap-2.5">
          {PIPELINE.map((step, i) => (
            <Fragment key={step.label}>
              <li
                className="seq pipe-chip flex items-center gap-1.5 rounded-full border border-line-strong bg-bg/70 px-2.5 py-1.5 text-[11px] font-semibold max-[359px]:gap-1 max-[359px]:px-2 max-[359px]:text-[10px] min-[400px]:text-xs whitespace-nowrap text-fg backdrop-blur-sm sm:px-4 sm:py-2 sm:text-sm"
                style={at(0.1 + i * 0.3)}
              >
                <span className="text-volt">{step.icon}</span>
                {step.label}
              </li>
              {i < PIPELINE.length - 1 && (
                <li aria-hidden className="seq text-muted" style={at(0.25 + i * 0.3)}>
                  <ArrowIcon size={12} />
                </li>
              )}
            </Fragment>
          ))}
        </ol>

        <h1 className="text-hero font-black tracking-[-0.055em] motion-safe:animate-rise">
          <span className="block">{fmtInt(OFFER.clips)} clips.</span>
          <span className="block">{OFFER.pages} pages.</span>
          <span className="block">
            <span className="text-volt [text-shadow:0_0_48px_rgb(212_255_58/0.35)]">${OFFER.price}</span> a month.
          </span>
        </h1>

        <p className="seq max-w-xl text-lg leading-relaxed text-pretty text-fg-2 sm:text-xl" style={at(0.55)}>
          We cut your long videos into scroll-stopping clips and post them every day on ~{OFFER.pages} Instagram &amp;
          YouTube pages we run for you.
        </p>

        <div id="hero-cta" className="seq flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row" style={at(0.8)}>
          <Cta href={IG_DM} size="lg" arrow>
            Get {OFFER.freeClips} free sample clips
          </Cta>
          <Cta href="#pricing" variant="ghost" size="lg" className="bg-bg/50 backdrop-blur-sm">
            See what's included
          </Cta>
        </div>

        <ul className="seq flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-fg-2" style={at(1)}>
          {PROMISES.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <CheckIcon size={15} className="text-volt" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#how"
        className="seq absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold text-muted transition-colors hover:text-fg [@media(min-height:700px)]:flex"
        style={at(1.4)}
      >
        How it works
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="motion-safe:animate-bounce">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </a>
    </section>
  )
}

function PlayIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 3.8v16.4a1 1 0 0 0 1.5.86l13.7-8.2a1 1 0 0 0 0-1.72L7.5 2.94A1 1 0 0 0 6 3.8Z" />
    </svg>
  )
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-page flex-col gap-6 border-t border-line px-5 pt-10 pb-32 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div className="flex items-center gap-3">
        <Monogram size={28} />
        <span>© Hemant Mahato · Short-form clipping</span>
      </div>
      <nav aria-label="Contact" className="flex flex-wrap gap-x-5 gap-y-2">
        <a href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
          Instagram
        </a>
        <a href={MAILTO} className="hover:text-fg">
          {EMAIL}
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
          LinkedIn
        </a>
      </nav>
    </footer>
  )
}
