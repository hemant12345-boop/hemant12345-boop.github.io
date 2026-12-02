import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { CLIPS } from './clips'
import { OFFER, fmtInt } from './content'
import { InstagramIcon, YouTubeIcon } from './ui'

/**
 * Interactive "how it works": a podcast is cut into clips, each clip flies to one of the
 * accounts, and views add up over a simulated month. Tap the podcast to cut clips yourself.
 *
 * It is an illustration, not a forecast: total views = clips posted × the average views per
 * clip the visitor picks (with a realistic spread: most clips small, a few go viral).
 */

const MONTH = 30
const DAY_MS = 520 // real ms per simulated day: a month plays in ~16s on phones
const SPAWN_MS = 300 // how often a clip is shown flying (the rest are counted, not drawn)
const FLIGHT_MS = 950
const ACCRUE_MS = 1600 // a clip's views arrive over this long after it lands
const EPISODE_DAYS = 3.75 // a new episode every ~4 days
/** Desktop plays slower (a month in ~34s, gentler flights) so each clip's journey is easy to follow. */
const DESKTOP_PACE = { time: 2.2, flight: 1.5 }
const PHONE_PACE = { time: 1, flight: 1 }
const BARS = 72
const AVGS = [200, 500, 1000, 2000, 5000]
const DEFAULT_AVG = 2 // 1,000
const CARD_W = 40
const CARD_H = 71

const ACCOUNTS = [
  { handle: '@show.clips', color: '#7c5cff' },
  { handle: '@show.daily', color: '#20c3a3' },
  { handle: '@show.best', color: '#ff6a3d' },
  { handle: '@show.shorts', color: '#3d8bff' },
  { handle: '@show.reels', color: '#ff3d9a' },
].slice(0, OFFER.pages)

/** Deterministic waveform, so the server render and the browser match. */
const WAVE = Array.from({ length: BARS }, (_, i) => 0.18 + 0.82 * Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.43) * 0.4))

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })
const fmtCompact = (n: number) => compact.format(Math.round(n))

/** Views for one clip, mean ≈ avg: 80% small, 17% decent, 3% viral. */
function sampleViews(avg: number) {
  const r = Math.random()
  if (r < 0.03) return avg * (5 + Math.random() * 7)
  if (r < 0.2) return avg * (1 + Math.random() * 2)
  return avg * (0.2 + Math.random() * 0.6)
}

type Live = { acct: number; total: number; given: number; start: number }
type Sim = {
  running: boolean
  done: boolean
  day: number
  carry: number
  clips: number
  views: number
  acctViews: number[]
  live: Live[]
  rr: number
  last: number
  lastSpawn: number
  episode: number
  series: number[]
  latest: { acct: number; v: number } | null
  viral: { acct: number; v: number } | null
}
const newSim = (): Sim => ({
  running: false,
  done: false,
  day: 0,
  carry: 0,
  clips: 0,
  views: 0,
  acctViews: ACCOUNTS.map(() => 0),
  live: [],
  rr: 0,
  last: 0,
  lastSpawn: 0,
  episode: 0,
  series: [0],
  latest: null,
  viral: null,
})

type Snap = { day: number; clips: number; views: number; acctViews: number[]; series: number[]; running: boolean; done: boolean }
const snapOf = (s: Sim): Snap => ({
  day: s.day,
  clips: s.clips,
  views: s.views,
  acctViews: [...s.acctViews],
  series: [...s.series],
  running: s.running,
  done: s.done,
})

type Flying = { id: number; sx: number; sy: number; ex: number; ey: number; r: number; dur: number; acct: number; v: number; viral: boolean; look: number }
type Floater = { id: number; acct: number; v: number; viral: boolean }

let uid = 0

export function PodcastSim() {
  const [accounts, setAccounts] = useState<number>(OFFER.pages)
  const [avgStep, setAvgStep] = useState(DEFAULT_AVG)
  const avg = AVGS[avgStep]
  const [snap, setSnap] = useState<Snap>(() => snapOf(newSim()))
  const [flying, setFlying] = useState<Flying[]>([])
  const [floaters, setFloaters] = useState<Floater[]>([])
  const [shown, setShown] = useState<(number | null)[]>(() => ACCOUNTS.map(() => null)) // clip look on each phone
  const [pops, setPops] = useState<number[]>(() => ACCOUNTS.map(() => 0))
  const [cuts, setCuts] = useState<number[]>([])
  const [hinted, setHinted] = useState(false)

  const sim = useRef<Sim>(newSim())
  const raf = useRef(0)
  const cfg = useRef({ accounts, avg })
  cfg.current = { accounts, avg }
  const pace = useRef(PHONE_PACE)

  useEffect(() => {
    const desktop = matchMedia('(min-width: 1024px)')
    const update = () => {
      pace.current = desktop.matches ? DESKTOP_PACE : PHONE_PACE
    }
    update()
    desktop.addEventListener('change', update)
    return () => desktop.removeEventListener('change', update)
  }, [])

  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const wave = useRef<HTMLButtonElement>(null)
  const phones = useRef<(HTMLDivElement | null)[]>([])
  const autoPaused = useRef(false)
  const played = useRef(false)

  /** Launch a clip card from a point on the waveform to an account's phone. */
  const spawn = useCallback((frac: number, acct: number, v: number) => {
    const st = stage.current?.getBoundingClientRect()
    const wv = wave.current?.getBoundingClientRect()
    const ph = phones.current[acct]?.getBoundingClientRect()
    if (!st || !wv || !ph) return
    const bar = Math.round(frac * (BARS - 1))
    setCuts((c) => [...c, bar - 1, bar, bar + 1])
    setFlying((f) => [
      ...f.slice(-10),
      {
        id: ++uid,
        sx: wv.left - st.left + frac * wv.width - CARD_W / 2,
        sy: wv.top - st.top + wv.height / 2 - CARD_H / 2,
        ex: ph.left - st.left + ph.width / 2 - CARD_W / 2,
        ey: ph.top - st.top + ph.height / 2 - CARD_H / 2,
        r: Math.random() * 16 - 8,
        dur: FLIGHT_MS * pace.current.flight,
        acct,
        v,
        viral: v >= cfg.current.avg * 5,
        look: Math.floor(Math.random() * CLIPS.length),
      },
    ])
  }, [])

  const loop = useCallback(
    (t: number) => {
      const s = sim.current
      const { accounts: n, avg: a } = cfg.current
      const dayMs = DAY_MS * pace.current.time
      const accrueMs = ACCRUE_MS * pace.current.time
      const dt = Math.min(64, t - s.last)
      s.last = t

      if (s.running) {
        s.day = Math.min(MONTH, s.day + dt / dayMs)
        s.carry += ((OFFER.clips / MONTH / OFFER.pages) * n * dt) / dayMs
        while (s.carry >= 1) {
          s.carry -= 1
          const acct = s.rr++ % n
          const v = sampleViews(a)
          s.live.push({ acct, total: v, given: 0, start: t })
          s.clips++
          s.latest = { acct, v }
          if (v >= a * 5 && !s.viral) s.viral = { acct, v }
        }
        while (s.series.length <= Math.floor(s.day)) s.series.push(s.views)

        const episode = Math.floor(s.day / EPISODE_DAYS)
        if (episode !== s.episode) {
          s.episode = episode
          setCuts([])
        }
        if (t - s.lastSpawn > SPAWN_MS * pace.current.time && s.latest) {
          s.lastSpawn = t
          const pick = s.viral ?? s.latest
          s.viral = null
          spawn((s.day % EPISODE_DAYS) / EPISODE_DAYS, pick.acct, pick.v)
        }
        if (s.day >= MONTH) {
          s.running = false
          s.done = true
        }
      }

      // Views arrive over a couple of seconds after each clip goes live.
      for (const c of s.live) {
        const p = Math.max(0, Math.min(1, (t - c.start) / accrueMs))
        const add = c.total * p - c.given
        c.given += add
        s.views += add
        s.acctViews[c.acct] += add
      }
      s.live = s.live.filter((c) => t - c.start < accrueMs)

      setSnap(snapOf(s))
      raf.current = s.running || s.live.length ? requestAnimationFrame(loop) : 0
    },
    [spawn],
  )

  const kick = useCallback(() => {
    if (raf.current) return
    sim.current.last = performance.now()
    raf.current = requestAnimationFrame(loop)
  }, [loop])

  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current)
    raf.current = 0
    sim.current = newSim()
    setSnap(snapOf(sim.current))
    setFlying([])
    setFloaters([])
    setShown(ACCOUNTS.map(() => null))
    setCuts([])
  }, [])

  const play = useCallback(() => {
    if (sim.current.done) reset()
    played.current = true
    sim.current.running = true
    kick()
  }, [kick, reset])

  const pause = useCallback(() => {
    sim.current.running = false
    setSnap(snapOf(sim.current))
  }, [])

  // Changing a setting replays the month with it, so the difference is visible at once.
  const prevSettings = useRef({ accounts, avgStep })
  useEffect(() => {
    const prev = prevSettings.current
    if (prev.accounts === accounts && prev.avgStep === avgStep) return
    prevSettings.current = { accounts, avgStep }
    reset()
    play()
  }, [accounts, avgStep, reset, play])

  /** Tap the podcast: cut a clip at that moment and send it out. */
  const clipHere = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const frac = e.detail > 0 ? Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) : Math.random()
    const s = sim.current
    const acct = s.rr++ % cfg.current.accounts
    const v = sampleViews(cfg.current.avg)
    s.clips++
    s.live.push({ acct, total: v, given: 0, start: performance.now() + FLIGHT_MS * pace.current.flight })
    spawn(frac, acct, v)
    setHinted(true)
    kick()
  }

  const land = (f: Flying) => {
    setFlying((all) => all.filter((x) => x.id !== f.id))
    setShown((s) => s.map((look, i) => (i === f.acct ? f.look : look)))
    setPops((p) => p.map((k, i) => (i === f.acct ? k + 1 : k)))
    setFloaters((all) => [...all.slice(-12), { id: f.id, acct: f.acct, v: f.v, viral: f.viral }])
  }

  // Play once when it scrolls into view (unless the visitor prefers less motion); pause off-screen.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([e]) => {
        const s = sim.current
        if (e.isIntersecting) {
          if (!played.current && !calm) play()
          else if (autoPaused.current) {
            autoPaused.current = false
            s.running = true
            kick()
          }
        } else if (s.running) {
          autoPaused.current = true
          pause()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf.current)
    }
  }, [play, pause, kick])

  const { day, clips, views, acctViews, series, running, done } = snap
  const playhead = (day % EPISODE_DAYS) / EPISODE_DAYS
  const episode = Math.floor(Math.min(day, MONTH - 0.001) / EPISODE_DAYS) + 1

  return (
    <div ref={root} className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
      {/* ── Stage: podcast → clips → accounts ── */}
      <div
        ref={stage}
        className="relative overflow-hidden rounded-card border border-line bg-[radial-gradient(120%_70%_at_50%_0%,rgb(212_255_58/0.08),transparent_60%),var(--color-surface)] p-4 sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-volt text-bg max-[359px]:hidden">
              <MicIcon />
            </span>
            <div className="leading-tight whitespace-nowrap">
              <p className="font-extrabold tracking-[-0.02em]">Your podcast</p>
              <p className="tabular text-xs text-muted">Episode {episode} · 1:12:48</p>
            </div>
          </div>
          <span className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${hinted ? 'border-line text-muted' : 'border-volt/50 text-volt motion-safe:animate-blink'}`}>
            <ScissorsSmall /> Tap to clip
          </span>
        </div>

        <button
          ref={wave}
          type="button"
          onClick={clipHere}
          aria-label="Clip a moment from the podcast"
          className="relative mt-4 flex h-16 w-full cursor-crosshair items-center gap-[2px] rounded-lg sm:h-20"
        >
          <Wave cuts={cuts} />
          <span
            aria-hidden
            className="absolute -inset-y-1.5 w-0.5 -translate-x-1/2 rounded-full bg-fg shadow-[0_0_10px_rgb(255_255_255/0.8)]"
            style={{ left: `${playhead * 100}%` }}
          />
        </button>

        {/* Flight space: a Play button before the first run, then (on phones) the live total. */}
        <div className="relative h-28 sm:h-36">
          <span aria-hidden className="absolute inset-x-6 top-1/2 h-px bg-[repeating-linear-gradient(to_right,rgb(255_255_255/0.12)_0_6px,transparent_6px_12px)]" />
          {day === 0 && !running ? (
            <button
              type="button"
              onClick={play}
              className="absolute top-1/2 left-1/2 inline-flex h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-volt px-5 text-sm font-bold whitespace-nowrap text-bg shadow-[0_12px_32px_-10px_rgb(212_255_58/0.7)] transition-transform active:scale-[0.97]"
            >
              <PlayIcon />
              Play a month
            </button>
          ) : (
            <div aria-hidden className="absolute inset-0 grid place-items-center lg:hidden">
              <div className="rounded-2xl bg-bg/75 px-4 py-1.5 text-center backdrop-blur-sm">
                <span className="tabular block text-[10px] font-bold tracking-[0.16em] text-muted uppercase">
                  Total views · day {Math.floor(day)}
                </span>
                <span className={`tabular block text-3xl font-black tracking-[-0.04em] ${done ? 'text-volt' : ''}`}>
                  {fmtInt(Math.round(views))}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-2 max-[359px]:gap-1.5 sm:gap-3" style={{ gridTemplateColumns: `repeat(${ACCOUNTS.length}, minmax(0, 1fr))` }}>
          {ACCOUNTS.map((a, i) => {
            const on = i < accounts
            const look = shown[i]
            return (
              <div
                key={a.handle}
                className={`relative flex flex-col items-center gap-2 rounded-2xl border p-1.5 transition-opacity max-[359px]:p-1 duration-300 sm:p-2.5 ${on ? 'border-line bg-white/[0.03]' : 'border-dashed border-line opacity-25'}`}
              >
                <span className="size-4 shrink-0 self-start rounded-full sm:size-5" style={{ background: a.color }} />
                <div
                  ref={(el) => {
                    phones.current[i] = el
                  }}
                  className="relative aspect-[9/16] w-full overflow-hidden rounded-lg border border-white/10 bg-black/40"
                >
                  {look === null ? (
                    <span className="absolute inset-0 grid place-items-center text-white/25">
                      <span className="flex gap-1">
                        <InstagramIcon size={12} />
                        <YouTubeIcon size={12} />
                      </span>
                    </span>
                  ) : (
                    <MiniClip key={pops[i]} look={look} className="sim-anim animate-[clip-pop_0.45s_var(--ease-out-expo)_both]" />
                  )}
                </div>
                <div className="text-center leading-tight">
                  <span className="tabular block text-sm font-black tracking-[-0.02em] max-[359px]:text-[10px] sm:text-base">{on ? fmtCompact(acctViews[i]) : 'Off'}</span>
                  <span className="block text-[10px] text-muted">{on ? 'views' : 'not posting'}</span>
                </div>
                <span className="hidden w-full truncate text-center text-[10px] font-semibold text-fg-2 sm:block">{a.handle}</span>
                {floaters
                  .filter((f) => f.acct === i)
                  .map((f) => (
                    <span
                      key={f.id}
                      onAnimationEnd={() => setFloaters((all) => all.filter((x) => x.id !== f.id))}
                      className={`sim-anim tabular pointer-events-none absolute top-6 left-1/2 z-10 animate-[float-up_1.1s_ease-out_both] rounded-full px-1.5 py-0.5 font-black whitespace-nowrap ${f.viral ? 'bg-volt text-xs text-bg shadow-[0_0_20px_rgb(212_255_58/0.7)]' : 'text-[11px] text-volt'}`}
                    >
                      +{fmtCompact(f.v)}
                      {f.viral && ' 🔥'}
                    </span>
                  ))}
              </div>
            )
          })}
        </div>

        {/* Clips in flight */}
        {flying.map((f) => (
          <div
            key={f.id}
            aria-hidden
            className="sim-fly pointer-events-none absolute top-0 left-0 z-20"
            style={{ '--sx': `${f.sx}px`, '--ex': `${f.ex}px`, '--dur': `${f.dur}ms` } as CSSProperties}
          >
            <div
              className="sim-fly-y"
              style={{ '--sy': `${f.sy}px`, '--ey': `${f.ey}px`, '--r': `${f.r}deg` } as CSSProperties}
              onAnimationEnd={() => land(f)}
            >
              <div
                className={`overflow-hidden rounded-md border ${f.viral ? 'border-volt shadow-[0_0_24px_rgb(212_255_58/0.8)]' : 'border-white/25 shadow-[0_10px_24px_rgb(0_0_0/0.6)]'}`}
                style={{ width: CARD_W, height: CARD_H }}
              >
                <MiniClip look={f.look} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Results + controls ── */}
      <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span className="tabular">
              Day <b className="text-fg">{Math.floor(day)}</b> of {MONTH}
            </span>
            <span className="tabular">
              <b className="text-fg">{fmtInt(clips)}</b> clips posted
            </span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full rounded-full bg-volt" style={{ width: `${(day / MONTH) * 100}%` }} />
          </div>
        </div>

        <div>
          <p className="text-sm text-fg-2">Total views</p>
          <p className={`tabular text-5xl font-black tracking-[-0.045em] transition-colors sm:text-6xl ${done ? 'text-volt' : ''}`}>
            {fmtInt(Math.round(views))}
          </p>
        </div>

        <Chart series={series} day={day} views={views} avg={avg} accounts={accounts} />

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <span id="sim-accounts" className="text-sm text-fg-2">
              Accounts posting
            </span>
            <div role="radiogroup" aria-labelledby="sim-accounts" className="flex rounded-full bg-white/[0.06] p-1">
              {[1, OFFER.pages].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={accounts === n}
                  onClick={() => setAccounts(n)}
                  className={`h-8 min-w-12 rounded-full px-3 text-sm font-bold transition-colors ${accounts === n ? 'bg-volt text-bg' : 'text-fg-2 hover:text-fg'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="sim-avg" className="flex items-baseline justify-between gap-3 text-sm text-fg-2">
              <span>Average views per clip</span>
              <output htmlFor="sim-avg" className="tabular font-black text-fg">
                {fmtCompact(avg)}
              </output>
            </label>
            <input
              id="sim-avg"
              type="range"
              min={0}
              max={AVGS.length - 1}
              step={1}
              value={avgStep}
              onChange={(e) => setAvgStep(Number(e.target.value))}
              aria-valuetext={`${fmtCompact(avg)} views per clip`}
              className="range"
              style={{ '--fill': `${(avgStep / (AVGS.length - 1)) * 100}%` } as CSSProperties}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={running ? pause : play}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-volt font-bold text-bg transition-transform active:scale-[0.97]"
            >
              {running ? <PauseIcon /> : <PlayIcon />}
              {running ? 'Pause' : done ? 'Replay the month' : day > 0 ? 'Resume' : 'Play a month'}
            </button>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset"
              className="grid size-12 place-items-center rounded-full text-fg-2 ring-1 ring-line-strong ring-inset hover:text-fg"
            >
              <ResetIcon />
            </button>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted">
          Illustration: clips posted × the average views you pick, with a real-world spread (most clips small, a few go
          viral). Real numbers depend on your content. We guarantee the clips, not the views.
        </p>
      </div>
    </div>
  )
}

/** The waveform bars; only re-renders when the cut marks change. */
const Wave = memo(function Wave({ cuts }: { cuts: number[] }) {
  const cut = new Set(cuts)
  return (
    <>
      {WAVE.map((h, i) => (
        <span
          key={i}
          aria-hidden
          className={`flex-1 rounded-full transition-colors duration-300 ${cut.has(i) ? 'bg-volt shadow-[0_0_8px_rgb(212_255_58/0.6)]' : 'bg-white/25'}`}
          style={{ height: `${h * 100}%` }}
        />
      ))}
    </>
  )
})

/** Chart: views over the month, with the other setup as a dashed ghost line for comparison. */
function Chart({ series, day, views, avg, accounts }: { series: number[]; day: number; views: number; avg: number; accounts: number }) {
  const max = OFFER.clips * avg * 1.15
  const X = (d: number) => (d / MONTH) * 300
  const Y = (v: number) => 100 - Math.min(1, v / max) * 100
  const pts = [...series.map((v, i) => [X(i), Y(v)]), [X(day), Y(views)]]
  const line = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L')
  const other = accounts === OFFER.pages ? 1 : OFFER.pages
  const otherTotal = (OFFER.clips / OFFER.pages) * other * avg

  return (
    <div className="relative">
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="block h-24 w-full overflow-visible sm:h-28" aria-hidden>
        <defs>
          <linearGradient id="sim-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d4ff3a" stopOpacity="0.35" />
            <stop offset="1" stopColor="#d4ff3a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,100H300" stroke="rgb(255 255 255 / 0.1)" vectorEffect="non-scaling-stroke" />
        <path d={`M0,100L300,${Y(otherTotal).toFixed(1)}`} stroke="rgb(255 255 255 / 0.35)" strokeDasharray="4 4" fill="none" vectorEffect="non-scaling-stroke" />
        {day > 0 && (
          <>
            <path d={`${line}L${X(day).toFixed(1)},100L0,100Z`} fill="url(#sim-area)" />
            <path d={line} stroke="#d4ff3a" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </>
        )}
      </svg>
      <span className="tabular absolute right-0 text-[11px] font-semibold text-muted" style={{ top: `calc(${Y(otherTotal)}% - 1.4rem)` }}>
        {other} {other === 1 ? 'account' : 'accounts'} ≈ {fmtCompact(otherTotal)}
      </span>
    </div>
  )
}

function MiniClip({ look, className = '' }: { look: number; className?: string }) {
  const c = CLIPS[look % CLIPS.length]
  return (
    <div className={`relative size-full ${className}`} style={{ backgroundImage: `linear-gradient(170deg, ${c.from}, ${c.to})` }}>
      <span className="absolute inset-x-[16%] top-[28%] h-[6%] rounded-full bg-white/85" />
      <span className="absolute inset-x-[26%] top-[38%] h-[6%] rounded-full bg-volt" />
      <svg viewBox="0 0 90 70" className="absolute inset-x-0 bottom-0 h-auto w-full" fill="rgb(255 255 255 / 0.14)">
        <circle cx="45" cy="26" r="13" />
        <path d="M17 70c0-18 12-32 28-32s28 14 28 32Z" />
      </svg>
      <span className="absolute inset-x-[10%] bottom-[5%] h-[2.5%] overflow-hidden rounded-full bg-white/25">
        <span className="block h-full w-2/5 bg-white" />
      </span>
    </div>
  )
}

function MicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  )
}

function ScissorsSmall() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 3.8v16.4a1 1 0 0 0 1.5.86l13.7-8.2a1 1 0 0 0 0-1.72L7.5 2.94A1 1 0 0 0 6 3.8Z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="5" y="3" width="5" height="18" rx="1.5" />
      <rect x="14" y="3" width="5" height="18" rx="1.5" />
    </svg>
  )
}

function ResetIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  )
}
