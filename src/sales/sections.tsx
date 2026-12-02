import type { ReactNode } from 'react'
import { Calculator } from './Calculator'
import { ClipMachine } from './ClipMachine'
import { PodcastSim } from './PodcastSim'
import { AGENCY_MINIMUM, IG_DM, IG_HANDLE, INSTAGRAM_PROFILE, LINKEDIN, MAILTO, OFFER, PAY_PER_VIEW_RANGE, fmtInt } from './content'
import { CheckIcon, Cta, InstagramIcon, LinkedInIcon, MailIcon, Monogram, Section, SectionHead } from './ui'

const clips = fmtInt(OFFER.clips)

/* ── Who it's for ─────────────────────────────────────────────── */

const AUDIENCE = ['Podcasts', 'YouTubers', 'Streamers', 'Founders', 'Coaches & courses', 'Apps & AI', 'Brands with video']

export function BuiltFor() {
  return (
    <div className="mx-auto flex max-w-page flex-wrap items-center gap-2 px-5 sm:px-8">
      <span className="mr-2 text-xs font-bold tracking-[0.18em] text-muted uppercase">Built for</span>
      {AUDIENCE.map((a) => (
        <span key={a} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-fg-2">
          {a}
        </span>
      ))}
    </div>
  )
}

/* ── The offer in four numbers ────────────────────────────────── */

const NUMBERS = [
  { value: clips, label: 'clips every month' },
  { value: `~${OFFER.pages}`, label: 'Instagram & YouTube pages' },
  { value: `~${OFFER.postsPerDay}`, label: 'posts a day' },
  { value: `$${OFFER.perClip}`, label: 'per clip' },
]

export function Numbers() {
  return (
    <div className="mx-auto mt-14 max-w-page px-5 sm:px-8">
      <dl className="grid grid-cols-2 overflow-hidden rounded-card border border-line lg:grid-cols-4">
        {NUMBERS.map((n, i) => (
          <div
            key={n.label}
            className={`flex flex-col gap-1 p-6 sm:p-8 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <dt className="order-2 text-sm text-fg-2">{n.label}</dt>
            <dd className="tabular order-1 text-4xl font-black tracking-[-0.04em] sm:text-5xl">{n.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/* ── Why volume ───────────────────────────────────────────────── */

export function WhyVolume() {
  return (
    <Section>
      <div className="reveal">
        <SectionHead
          eyebrow="Why clipping works"
          title={
            <>
              Short-form is a volume game. <span className="text-muted">Most people play it with one account.</span>
            </>
          }
          intro="Watch one podcast get clipped and posted across five accounts. Press play, switch to one account to compare, or tap the podcast to cut a clip yourself."
        />
      </div>
      <div className="reveal mt-12">
        <PodcastSim />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <WhyCard
          visual={<ShotsVisual />}
          title="More shots, more hits"
          body="Every clip is a fresh test in front of new people. Nobody knows which one takes off, so the winners are the ones who post the most."
        />
        <WhyCard
          visual={<BuriedVisual />}
          title="Your best moments are buried"
          body="The line that would go viral is sitting at 47:12 of an episode most people never finish. We dig it out and put it in front of everyone."
        />
        <WhyCard
          visual={<DotsVisual />}
          title={`${OFFER.postsPerDay} posts a day is a full-time job`}
          body="Finding moments, cutting, captioning and posting all day is a team's worth of work. We take all of it off your plate."
        />
      </div>
    </Section>
  )
}

function WhyCard({ visual, title, body }: { visual: ReactNode; title: string; body: string }) {
  return (
    <div className="reveal flex flex-col gap-5 rounded-card border border-line bg-surface p-6 sm:p-7">
      <div aria-hidden className="flex h-24 items-end">
        {visual}
      </div>
      <h3 className="text-xl font-extrabold tracking-[-0.03em]">{title}</h3>
      <p className="leading-relaxed text-fg-2">{body}</p>
    </div>
  )
}

const BARS = [18, 30, 14, 24, 40, 16, 22, 100, 20, 28, 12, 34, 18, 26]

function ShotsVisual() {
  return (
    <div className="flex h-full w-full items-end gap-1.5">
      {BARS.map((h, i) => (
        <span key={i} className={`flex-1 rounded-t-[3px] ${h === 100 ? 'bg-volt' : 'bg-white/15'}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  )
}

function BuriedVisual() {
  return (
    <div className="relative w-full pb-2">
      <span className="absolute bottom-6 left-[64%] -translate-x-1/2 rounded-md bg-volt px-2 py-0.5 text-xs font-black text-bg tabular">47:12</span>
      <span className="absolute bottom-2 left-[64%] h-4 w-0.5 -translate-x-1/2 bg-volt" />
      <div className="h-2 rounded-full bg-white/10">
        <div className="h-full w-[18%] rounded-full bg-white/30" />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-muted tabular">
        <span>0:00</span>
        <span>1:12:48</span>
      </div>
    </div>
  )
}

function DotsVisual() {
  return (
    <div className="grid w-full grid-cols-13 gap-1.5">
      {Array.from({ length: OFFER.postsPerDay }, (_, i) => (
        <span key={i} className={`aspect-square rounded-full ${i < 40 ? 'bg-volt' : 'bg-volt/25'}`} />
      ))}
    </div>
  )
}

/* ── How it works ─────────────────────────────────────────────── */

const STEPS = [
  { when: 'Day 0', title: 'Send your content', body: 'A link to your channel or a folder of long videos. That is all we need from you.' },
  { when: 'Week 1', title: 'We set up your pages', body: `~${OFFER.pages} Instagram & YouTube pages built around your content, each one pointing back to you.` },
  { when: 'Every day', title: 'We clip and post', body: 'We pick the moments, cut a hook into the first second, add captions, frame it 9:16, check it, and post.' },
  { when: 'Every month', title: 'You get a report', body: 'Views, top clips and what is working, so the next month gets sharper than the last.' },
]

export function HowItWorks() {
  return (
    <Section id="how" className="border-t border-line">
      <div className="reveal">
        <SectionHead eyebrow="How it works" title={`From one long video to ${OFFER.postsPerDay} posts a day.`} />
      </div>
      <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="reveal mx-auto w-full max-w-md lg:sticky lg:top-10 lg:max-w-none">
          <ClipMachine />
        </div>
        <ol className="flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal flex gap-5 rounded-card border border-line bg-surface p-6">
              <span className="tabular text-4xl leading-none font-black tracking-[-0.05em] text-white/15">0{i + 1}</span>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg font-extrabold tracking-[-0.02em]">{s.title}</h3>
                  <span className="rounded-full bg-volt-dim px-2.5 py-0.5 text-xs font-bold text-volt">{s.when}</span>
                </div>
                <p className="leading-relaxed text-fg-2">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* ── Pricing ──────────────────────────────────────────────────── */

const INCLUDED = [
  `~${clips} short-form clips every month`,
  `~${OFFER.pages} Instagram & YouTube pages, set up and run for you`,
  'A hook in the first second of every clip',
  'Captions, 9:16 framing, titles and hashtags',
  `~${OFFER.postsPerDay} posts a day, every day`,
  'A person checks every clip before it posts',
  'Monthly report: views, top clips, what is next',
  'Month to month. Cancel anytime.',
]

export function Pricing() {
  return (
    <Section id="pricing" className="border-t border-line">
      <div className="reveal">
        <SectionHead eyebrow="Pricing" title="One plan. Everything in it." intro="No tiers, no per-view fees, no minimum campaign. One flat monthly price." />
      </div>
      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="reveal relative flex flex-col rounded-card bg-surface p-6 ring-2 ring-volt sm:p-8">
          <span className="absolute -top-3 left-6 rounded-full bg-volt px-3 py-1 text-xs font-black tracking-wide text-bg uppercase sm:left-8">
            Done for you
          </span>
          <p className="text-sm font-semibold text-fg-2">Monthly plan</p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="tabular text-7xl font-black tracking-[-0.06em]">${OFFER.price}</span>
            <span className="text-lg font-semibold text-muted">/ month</span>
          </p>
          <p className="mt-1 text-sm font-semibold text-volt">≈ ${OFFER.perClip} per clip</p>
          <ul className="mt-7 flex flex-col gap-3.5">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-3 leading-snug">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-volt text-bg">
                  <CheckIcon size={12} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <Cta href={IG_DM} size="lg" arrow className="w-full">
              Start with {OFFER.freeClips} free clips
            </Cta>
            <p className="mt-3 text-center text-sm text-muted">See your own clips first. Pay only if you want the rest.</p>
          </div>
        </div>
        <div className="reveal">
          <Calculator />
        </div>
      </div>
    </Section>
  )
}

/* ── Compared with pay-per-view agencies ──────────────────────── */

const COMPARE: [string, string, string][] = [
  ['How you pay', `Per 1,000 views (${PAY_PER_VIEW_RANGE})`, `$${OFFER.price} flat a month`],
  ['Minimum spend', `Often ${AGENCY_MINIMUM}+ a campaign`, 'None. Start with free clips'],
  ['When a clip goes viral', 'Your bill goes up', `Still $${OFFER.price}`],
  ['Clips a month', 'Depends on budget', `~${clips}`],
  ['Where clips go', "Clippers' own accounts", `~${OFFER.pages} pages run for you`],
  ['Proof before you pay', "Other brands' case studies", `${OFFER.freeClips} free clips of your content`],
]

export function Compare() {
  return (
    <Section className="border-t border-line">
      <div className="reveal">
        <SectionHead eyebrow="How it compares" title="Big-agency output, without the big-agency bill." />
      </div>
      <div className="reveal mt-12 overflow-hidden rounded-card border border-line">
        <div className="grid grid-cols-2 sm:grid-cols-[1.1fr_1fr_1fr]">
          <div className="hidden sm:block" />
          <div className="border-b border-line p-4 text-sm font-bold text-fg-2 sm:p-5">Pay-per-view agencies</div>
          <div className="border-b border-line bg-volt-dim p-4 text-sm font-black text-volt sm:p-5">Here</div>
          {COMPARE.map(([label, them, us], i) => {
            const last = i === COMPARE.length - 1
            return (
              <div key={label} className="contents">
                <div className={`col-span-2 px-4 pt-4 text-xs font-bold tracking-[0.12em] text-muted uppercase sm:col-span-1 sm:p-5 sm:text-sm sm:tracking-normal sm:normal-case ${last ? '' : 'sm:border-b sm:border-line'}`}>
                  {label}
                </div>
                <div className={`p-4 pt-2 text-fg-2 sm:p-5 ${last ? '' : 'border-b border-line'}`}>{them}</div>
                <div className={`bg-volt-dim p-4 pt-2 font-bold sm:p-5 ${last ? '' : 'border-b border-line'}`}>{us}</div>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

/* ── Who you'll work with ─────────────────────────────────────── */

export function Founder() {
  return (
    <Section className="border-t border-line">
      <div className="reveal grid gap-8 rounded-card border border-line bg-surface p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-12">
        <Monogram size={80} />
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs font-bold tracking-[0.18em] text-volt uppercase">Who you'll work with</p>
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">Hi, I'm Hemant.</h2>
          <p className="text-lg leading-relaxed text-fg-2">
            I run this myself, so you deal with me directly, not an account manager who has to check with someone.
          </p>
          <p className="text-lg leading-relaxed text-fg-2">
            I build apps and AI automation (two apps live on the Play Store). That is how we put out this much volume
            without cutting corners: software does the grunt work, and a person checks every clip before it goes out.
          </p>
          <p className="text-sm text-muted">Previously on the social media team at Palmonas.</p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Cta href={INSTAGRAM_PROFILE} variant="ghost" size="sm">
              <InstagramIcon size={16} />@{IG_HANDLE}
            </Cta>
            <Cta href={LINKEDIN} variant="ghost" size="sm">
              <LinkedInIcon />
              LinkedIn
            </Cta>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ── FAQ ──────────────────────────────────────────────────────── */

const FAQ: [string, string][] = [
  [
    'Do you guarantee views?',
    `No, and be careful with anyone who promises views without charging you per view. What we guarantee is the work: ~${clips} clips a month, posted across your pages. Views depend on your content and the algorithm; volume gives every good moment a real shot.`,
  ],
  [
    'Whose pages are they?',
    `We set up and run ~${OFFER.pages} pages on Instagram and YouTube, themed around your content and pointing back to you. Prefer clips on accounts you already own? We can post there too.`,
  ],
  [
    'What do I need to send?',
    'A link to your channel or a folder of long videos: podcasts, streams, YouTube videos, interviews, webinars. If it is already published, we can start from that. You just need to own the content or have the rights to it.',
  ],
  [
    'How fast can you start?',
    `Your ${OFFER.freeClips} free sample clips arrive within ${OFFER.freeClipsHours} hours. Once you are in, your pages are set up and posting within the first week.`,
  ],
  [
    'Why is this so much cheaper than other clipping agencies?',
    'Big agencies pay thousands of clippers for every view, and that cost is passed on to you. We run the pages ourselves with our own tools, so there is no per-view payout to charge you for.',
  ],
  [
    'Why not just hire an editor?',
    `An editor hands you edits, and you still have to find the moments and post them. Here, ~${clips} clips a month are picked, edited, captioned and posted for you, for $${OFFER.price}.`,
  ],
  [
    'Is it brand safe?',
    'A person checks every clip before it posts. Tell us any topics or moments that are off-limits, and anything you do not like comes down when you ask.',
  ],
  ['Is there a contract?', 'No. It is month to month, and you can cancel any time before your next month starts.'],
]

export function Faq() {
  return (
    <Section id="faq" className="border-t border-line">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="reveal">
          <SectionHead eyebrow="FAQ" title="Questions people ask before they start." />
          <p className="mt-6 text-fg-2">
            Something else?{' '}
            <a href={IG_DM} target="_blank" rel="noopener noreferrer" className="font-semibold text-volt underline decoration-volt/40 underline-offset-4 hover:decoration-volt">
              Ask me in a DM
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col">
          {FAQ.map(([q, a]) => (
            <details key={q} className="faq group border-b border-line first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold tracking-[-0.02em]">
                {q}
                <span aria-hidden className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-xl leading-none text-fg-2 transition-transform duration-300 ease-out-expo">
                  +
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-fg-2">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Final call to action ─────────────────────────────────────── */

export function FinalCta() {
  return (
    <section id="final-cta" className="mx-auto w-full max-w-page px-5 pb-12 sm:px-8">
      <div className="reveal relative overflow-hidden rounded-[2rem] bg-volt px-6 py-14 text-center text-bg sm:px-16 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgb(255_255_255/0.45),transparent)]" />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
          <p className="text-xs font-black tracking-[0.18em] uppercase opacity-70">The best proof is your own content</p>
          <h2 className="text-h2 font-black tracking-[-0.045em] text-balance">See your clips before you pay a cent.</h2>
          <p className="max-w-lg text-lg leading-relaxed font-medium text-pretty opacity-80">
            Send one video. Within {OFFER.freeClipsHours} hours you will have {OFFER.freeClips} finished clips, free and yours to
            keep either way.
          </p>
          <div className="mt-3 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href={IG_DM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-bg px-7 font-bold text-fg transition-transform active:scale-[0.97]"
            >
              <InstagramIcon />
              DM me on Instagram
            </a>
            <a
              href={MAILTO}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-7 font-bold ring-2 ring-bg/80 ring-inset transition-[transform,background-color] hover:bg-bg/5 active:scale-[0.97]"
            >
              <MailIcon />
              Email instead
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
