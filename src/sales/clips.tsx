import { InstagramIcon, YouTubeIcon } from './ui'

/**
 * Illustrative short-form clip cards (no real creators, no view counts),
 * shared by the hero wall and the "how it works" diagram.
 */
export type Clip = { pre: string; hi: string; post?: string; from: string; to: string; yt?: boolean }

export const CLIPS: Clip[] = [
  { pre: 'Nobody talks', hi: 'about this', from: '#3b1d6e', to: '#0f0a1f' },
  { pre: 'I was', hi: 'wrong', post: 'about money', from: '#0d3b4f', to: '#071419', yt: true },
  { pre: 'Wait for', hi: 'the end', from: '#5a1a1a', to: '#160808' },
  { pre: 'Stop doing', hi: 'this', post: 'every morning', from: '#1f3d1a', to: '#0a1408', yt: true },
  { pre: 'The', hi: 'real reason', post: 'you stall', from: '#4a3410', to: '#140e05' },
  { pre: "He wasn't", hi: 'ready', post: 'for that', from: '#1a2a5a', to: '#080c1a', yt: true },
  { pre: "3 things I'd", hi: 'redo', from: '#4f1440', to: '#14060f' },
  { pre: 'This changed', hi: 'everything', from: '#2d2d36', to: '#0c0c10', yt: true },
  { pre: 'The', hi: '$0', post: 'marketing trick', from: '#123f36', to: '#06130f' },
  { pre: 'Why most', hi: 'quit', post: 'too early', from: '#5a2a10', to: '#170a04', yt: true },
  { pre: 'Say this', hi: 'instead', from: '#2a1d5e', to: '#0b0818' },
  { pre: 'I lost', hi: 'everything', post: 'at 22', from: '#4a1020', to: '#140409', yt: true },
  { pre: 'The', hi: 'one habit', post: 'that stuck', from: '#0f3350', to: '#050f18' },
  { pre: 'Do not', hi: 'skip', post: 'this part', from: '#3d3d12', to: '#121204', yt: true },
  { pre: 'Hot take:', hi: 'sleep', post: 'is a cheat code', from: '#3a1550', to: '#100616' },
  { pre: 'How I got my', hi: 'first client', from: '#13403a', to: '#051210', yt: true },
]

type Props = { clip: Clip; className?: string; posted?: boolean }

export function ClipCard({ clip, className = 'w-[5.6rem] sm:w-[6.4rem]', posted = false }: Props) {
  return (
    <div
      className={`relative aspect-[9/16] shrink-0 overflow-hidden rounded-xl border ${posted ? 'border-volt shadow-[0_0_28px_-4px_rgb(212_255_58/0.55)]' : 'border-white/10'} ${className}`}
      style={{ backgroundImage: `linear-gradient(170deg, ${clip.from}, ${clip.to})` }}
    >
      <span className="absolute top-1.5 right-1.5 text-white/80">{clip.yt ? <YouTubeIcon size={12} /> : <InstagramIcon size={12} />}</span>
      {posted && (
        <span className="absolute top-1.5 left-1.5 rounded-full bg-volt px-1.5 py-px text-[8px] font-black tracking-wide text-bg uppercase">Posted</span>
      )}
      <svg viewBox="0 0 90 70" className="absolute inset-x-0 bottom-0 h-auto w-full" fill="rgb(255 255 255 / 0.12)">
        <circle cx="45" cy="26" r="13" />
        <path d="M17 70c0-18 12-32 28-32s28 14 28 32Z" />
      </svg>
      <p className="absolute inset-x-1.5 top-[30%] text-center text-[10px] leading-[1.15] font-black tracking-[-0.01em] text-white uppercase [text-shadow:0_1px_6px_rgb(0_0_0/0.7)] sm:text-[11px]">
        {clip.pre} <span className="text-volt">{clip.hi}</span>
        {clip.post && <> {clip.post}</>}
      </p>
      <span className="absolute inset-x-1.5 bottom-1.5 h-0.5 overflow-hidden rounded-full bg-white/25">
        <span className="block h-full w-2/5 bg-white" />
      </span>
    </div>
  )
}
