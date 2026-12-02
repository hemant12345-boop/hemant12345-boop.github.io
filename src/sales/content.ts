import { EMAIL, INSTAGRAM_PROFILE, LINKEDIN } from '../content/links'

/**
 * The offer, in one place. Every number and promise on the sales page comes from here,
 * so changing the price or the terms is a one-line edit.
 */
export const OFFER = {
  price: 300, // USD per month
  clips: 2000, // short-form clips a month
  pages: 5, // Instagram & YouTube pages we run
  postsPerDay: 65, // ≈ clips / 30
  perClip: '0.15', // price / clips
  freeClips: 3, // free sample clips before paying
  freeClipsHours: 48, // turnaround for the free samples
} as const

/** Typical pay-per-view clipping rate, used only by the comparison calculator. */
export const PAY_PER_VIEW_CPM = 1.5 // USD per 1,000 views
export const PAY_PER_VIEW_RANGE = '$1–$5'
export const AGENCY_MINIMUM = '$15,000'

export const IG_HANDLE = 'i.m.hemant_mahato'
/** Opens a DM thread with me in the Instagram app (or instagram.com on desktop). */
export const IG_DM = `https://ig.me/m/${IG_HANDLE}`
export { EMAIL, INSTAGRAM_PROFILE, LINKEDIN }

export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Free sample clips')}&body=${encodeURIComponent(
  "Hi Hemant,\n\nHere's my channel / a video you can clip:\n\n",
)}`

export const fmtMoney = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
export const fmtInt = (n: number) => n.toLocaleString('en-US')
