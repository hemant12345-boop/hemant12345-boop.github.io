import { CLIPS, ClipCard } from './clips'
import { OFFER } from './content'
import { InstagramIcon, ScissorsIcon, YouTubeIcon } from './ui'

/**
 * Hero illustration of the service: one long video → dozens of captioned clips → ~5 pages.
 * Purely illustrative (no real creators, no view counts), described once for screen readers.
 */

/** Highlighted moments on the source timeline (start %, width %). */
const CUTS: [number, number][] = [
  [6, 5], [17, 4], [27, 6], [39, 3], [46, 5], [58, 4], [66, 6], [79, 4], [88, 5],
]

export function ClipMachine() {
  return (
    <div
      role="img"
      aria-label={`Illustration: one long video is cut into dozens of short captioned clips, posted every day across ${OFFER.pages} Instagram and YouTube pages.`}
      className="relative"
    >
      {/* Glow (gradient, not blur: cheap to paint). */}
      <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgb(212_255_58/0.13),transparent)]" />

      <div aria-hidden className="rounded-[1.75rem] border border-line bg-surface/80 p-3.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-sm sm:p-5">
        <SourceVideo />
        <Connector label="cut into dozens of clips" />
        <ClipReel />
        <Connector label={`posted daily to ~${OFFER.pages} pages`} />
        <Pages />
      </div>
    </div>
  )
}

function SourceVideo() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[linear-gradient(160deg,#1d1d26,#0d0d12)]">
      <div className="flex items-center justify-between px-3.5 pt-3 text-[11px] font-semibold text-fg-2">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-yt motion-safe:animate-blink" />
          Your long video
        </span>
        <span className="tabular text-muted">1:12:48</span>
      </div>
      <PodcastScene />
      {/* Timeline with the moments we cut, and a moving playhead. */}
      <div className="px-3.5 pb-3.5">
        <div className="relative h-2 rounded-full bg-white/10">
          {CUTS.map(([left, width]) => (
            <span key={left} className="absolute inset-y-0 rounded-full bg-volt" style={{ left: `${left}%`, width: `${width}%` }} />
          ))}
          <span className="absolute -top-1 h-4 w-0.5 -translate-x-1/2 rounded-full bg-fg shadow-[0_0_8px_rgb(255_255_255/0.6)] motion-safe:animate-playhead" />
        </div>
      </div>
    </div>
  )
}

/** Two people at mics, as simple shapes. */
function PodcastScene() {
  return (
    <svg viewBox="0 0 320 110" className="block h-auto w-full" fill="none">
      <g fill="rgb(255 255 255 / 0.13)">
        <circle cx="92" cy="44" r="17" />
        <path d="M56 110c0-24 16-42 36-42s36 18 36 42Z" />
        <circle cx="228" cy="44" r="17" />
        <path d="M192 110c0-24 16-42 36-42s36 18 36 42Z" />
      </g>
      <g stroke="rgb(255 255 255 / 0.28)" strokeWidth="3" strokeLinecap="round">
        <path d="M128 66l14 -8M142 58v52" />
        <path d="M192 66l-14 -8M178 58v52" />
      </g>
      <g fill="rgb(255 255 255 / 0.4)">
        <rect x="137" y="48" width="10" height="16" rx="5" transform="rotate(-30 142 56)" />
        <rect x="173" y="48" width="10" height="16" rx="5" transform="rotate(30 178 56)" />
      </g>
    </svg>
  )
}

function Connector({ label }: { label: string }) {
  return (
    <div className="relative flex justify-center py-3">
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgb(255_255_255/0.25)_0_4px,transparent_4px_8px)]" />
      <span className="relative flex items-center gap-1.5 rounded-full border border-line-strong bg-bg px-3 py-1 text-[11px] font-semibold text-fg-2">
        <ScissorsIcon />
        {label}
      </span>
    </div>
  )
}

function ClipReel() {
  return (
    <div className="-mx-3.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:-mx-5">
      <div className="flex w-max gap-2.5 motion-safe:animate-marquee">
        {[...CLIPS.slice(0, 8), ...CLIPS.slice(0, 8)].map((clip, i) => (
          <ClipCard key={i} clip={clip} />
        ))}
      </div>
    </div>
  )
}

const PAGE_COLORS = ['#7c5cff', '#20c3a3', '#ff6a3d', '#3d8bff', '#ff3d9a']

function Pages() {
  return (
    <div>
      <div className="grid grid-cols-5 gap-2">
        {PAGE_COLORS.slice(0, OFFER.pages).map((color, i) => (
          <div key={color} className="flex flex-col items-center gap-1.5 rounded-xl border border-line bg-white/[0.03] px-1 py-2.5">
            <span className="grid size-8 place-items-center rounded-full text-[13px] font-black text-bg sm:size-9" style={{ background: color }}>
              {i + 1}
            </span>
            <span className="flex gap-1 text-fg-2">
              <InstagramIcon size={11} />
              <YouTubeIcon size={11} />
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-fg-2">
        <span className="size-1.5 rounded-full bg-volt motion-safe:animate-blink" />
        <span>
          ≈ <b className="tabular text-fg">{OFFER.postsPerDay}</b> posts a day · <b className="tabular text-fg">{OFFER.clips.toLocaleString('en-US')}</b> a month
        </span>
      </p>
    </div>
  )
}
