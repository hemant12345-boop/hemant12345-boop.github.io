import { useEffect, useState } from 'react'
import { IG_DM, OFFER } from './content'
import { ArrowIcon } from './ui'

/**
 * Bottom bar that keeps the offer and the button in thumb reach: shown once the hero's
 * buttons have scrolled away, hidden again when the final call to action is on screen.
 */
export function StickyCta({ startId, endId }: { startId: string; endId: string }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const start = document.getElementById(startId)
    const end = document.getElementById(endId)
    if (!start || !end) return
    let pastStart = false
    let atEnd = false
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === start) pastStart = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === end) atEnd = e.isIntersecting
      }
      setShow(pastStart && !atEnd)
    })
    io.observe(start)
    io.observe(end)
    return () => io.disconnect()
  }, [startId, endId])

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-out-expo ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'}`}
    >
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full border border-line-strong bg-surface-2/90 py-2 pr-2 pl-5 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.9)] backdrop-blur-md">
        <p className="min-w-0 leading-tight">
          <span className="block text-[15px] font-black tracking-[-0.02em]">
            ${OFFER.price}
            <span className="font-semibold text-muted">/mo</span>
          </span>
          <span className="block truncate text-xs text-fg-2">
            {OFFER.clips.toLocaleString('en-US')} clips · {OFFER.pages} pages
          </span>
        </p>
        <a
          href={IG_DM}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-volt px-5 text-sm font-bold text-bg transition-transform active:scale-[0.97]"
        >
          Get {OFFER.freeClips} free clips
          <ArrowIcon size={16} />
        </a>
      </div>
    </div>
  )
}
