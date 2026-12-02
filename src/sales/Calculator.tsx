import { useId, useState } from 'react'
import { OFFER, PAY_PER_VIEW_CPM, PAY_PER_VIEW_RANGE, fmtMoney } from './content'

/** Monthly views to compare at (slider stops). */
const STEPS = [250_000, 500_000, 1_000_000, 2_000_000, 3_000_000, 5_000_000, 10_000_000, 20_000_000]
const START = 3 // 2M

const fmtViews = (n: number) => (n >= 1_000_000 ? `${n / 1_000_000}M` : `${n / 1_000}K`)
const BREAK_EVEN = (OFFER.price / PAY_PER_VIEW_CPM) * 1000

/** What the same views would cost on a pay-per-view model, against the flat price. */
export function Calculator() {
  const [step, setStep] = useState(START)
  const id = useId()
  const views = STEPS[step]
  const theirs = (views / 1000) * PAY_PER_VIEW_CPM
  const max = Math.max(theirs, OFFER.price)
  const fill = `${(step / (STEPS.length - 1)) * 100}%`

  return (
    <div className="flex h-full flex-col gap-6 rounded-card border border-line bg-surface p-6 sm:p-8">
      <div>
        <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-balance">Your bill doesn't grow when a clip blows up.</h3>
        <p className="mt-2 text-fg-2">Pay-per-view agencies charge for every view. We charge for the work.</p>
      </div>

      <div>
        <label htmlFor={id} className="flex flex-col gap-1 text-sm font-semibold text-fg-2">
          <span>If your clips get this many views in a month</span>
          <output htmlFor={id} className="tabular text-4xl font-black tracking-[-0.04em] text-fg">
            {fmtViews(views)} <span className="text-lg font-bold tracking-normal text-muted">views</span>
          </output>
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={STEPS.length - 1}
          step={1}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          aria-valuetext={`${fmtViews(views)} views`}
          className="range mt-2"
          style={{ ['--fill' as string]: fill }}
        />
        <div aria-hidden className="flex justify-between text-[11px] font-medium text-muted">
          <span>{fmtViews(STEPS[0])}</span>
          <span>{fmtViews(STEPS.at(-1)!)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4" aria-live="polite">
        <Bar label={`Pay-per-view at $${PAY_PER_VIEW_CPM.toFixed(2)} / 1,000`} value={fmtMoney(theirs)} pct={(theirs / max) * 100} tone="dim" />
        <Bar label="Here, flat" value={fmtMoney(OFFER.price)} pct={(OFFER.price / max) * 100} tone="volt" />
      </div>

      <p className="mt-auto text-xs leading-relaxed text-muted">
        Pay-per-view clipping usually runs {PAY_PER_VIEW_RANGE} per 1,000 views; this uses ${PAY_PER_VIEW_CPM.toFixed(2)}. Below{' '}
        {fmtViews(BREAK_EVEN)} views a month it would cost less than ${OFFER.price}. We don't sell views: we deliver ~
        {OFFER.clips.toLocaleString('en-US')} clips a month, and the views they earn cost nothing extra.
      </p>
    </div>
  )
}

function Bar({ label, value, pct, tone }: { label: string; value: string; pct: number; tone: 'dim' | 'volt' }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-sm text-fg-2">{label}</span>
        <span className={`tabular text-xl font-black ${tone === 'volt' ? 'text-volt' : 'text-fg'}`}>{value}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={`h-full rounded-full transition-[width] duration-500 ease-out-expo ${tone === 'volt' ? 'bg-volt' : 'bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.4)_0_6px,rgb(255_255_255/0.22)_6px_12px)]'}`}
          style={{ width: `${Math.max(pct, 2)}%` }}
        />
      </div>
    </div>
  )
}
