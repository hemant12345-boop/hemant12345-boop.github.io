import { useEffect, useRef, type CSSProperties } from 'react'
import { CLIPS, ClipCard } from './clips'

const ROWS = 6
const PER_ROW = 10
/** Seconds per loop, per row: different speeds make the wall feel alive, not mechanical. */
const SPEEDS = [70, 54, 82, 60, 76, 58]

/**
 * The hero backdrop: an endless, tilted wall of clips drifting past, which is what
 * 2,000 clips a month looks like. Rows alternate direction; on desktop the wall leans
 * toward the pointer. Decorative only (aria-hidden), transforms only (cheap to animate).
 * The drift runs even with reduced motion (a little slower): it is gentle and it is the point.
 */
export function ClipWall() {
  const tilt = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = tilt.current
    if (!el || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0
    const tick = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.setProperty('--px', x.toFixed(3))
      el.style.setProperty('--py', y.toFixed(3))
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5
      ty = e.clientY / innerHeight - 0.5
      if (!raf) raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', onMove, { passive: true })
    return () => {
      removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden className="wall-scroll pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 motion-safe:animate-[fade-in_1.6s_ease-out_both] [perspective:1100px]">
        <div
          ref={tilt}
          className="absolute top-1/2 left-1/2 flex w-[260%] flex-col gap-3 sm:w-[190%] sm:gap-4 [transform-style:preserve-3d]"
          style={{
            transform:
              'translate(-50%, -50%) rotateX(calc(30deg + var(--py, 0) * -8deg)) rotateY(calc(var(--px, 0) * 10deg)) rotateZ(-12deg)',
          }}
        >
          {Array.from({ length: ROWS }, (_, r) => {
            const row = Array.from({ length: PER_ROW }, (_, i) => CLIPS[(r * 5 + i * 3) % CLIPS.length])
            return (
              <div
                key={r}
                className="wall-row flex w-max gap-3 will-change-transform sm:gap-4"
                style={{ '--speed': `${SPEEDS[r]}s`, animationDirection: r % 2 ? 'reverse' : 'normal' } as CSSProperties}
              >
                {[...row, ...row].map((clip, i) => (
                  <ClipCard key={i} clip={clip} posted={(i + r * 3) % 7 === 2} className="w-[6.2rem] sm:w-[8.5rem]" />
                ))}
              </div>
            )
          })}
        </div>
      </div>
      {/* Darken the middle for the headline, fade the edges into the page. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_52%_at_50%_48%,rgb(9_9_11/0.94)_25%,rgb(9_9_11/0.7)_60%,rgb(9_9_11/0.25)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg via-bg/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
    </div>
  )
}
