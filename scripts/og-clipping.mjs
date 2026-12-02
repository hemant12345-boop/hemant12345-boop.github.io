// Link-preview card and icons for the sales page at /, in its palette (ink black + volt).
// Writes public/media/og-clipping.jpg, public/clips-icon.svg and public/clips-touch-icon.png.
// Run: node scripts/og-clipping.mjs
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'

const W = 1200
const H = 630
const BG = '#09090b'
const VOLT = '#d4ff3a'
const font = "Inter, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const clip = (x, y, rot, from, a, b) => `
  <g transform="rotate(${rot} ${x + 80} ${y + 142})">
    <rect x="${x}" y="${y}" width="160" height="284" rx="18" fill="url(#${from})" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2"/>
    <circle cx="${x + 80}" cy="${y + 200}" r="26" fill="#fff" fill-opacity="0.13"/>
    <path d="M${x + 24} ${y + 284}c0-34 25-58 56-58s56 24 56 58Z" fill="#fff" fill-opacity="0.13"/>
    <text x="${x + 80}" y="${y + 104}" text-anchor="middle" font-family="${font}" font-weight="900" font-size="19" fill="#fff">${a}</text>
    <text x="${x + 80}" y="${y + 128}" text-anchor="middle" font-family="${font}" font-weight="900" font-size="19" fill="${VOLT}">${b}</text>
    <rect x="${x + 14}" y="${y + 266}" width="132" height="4" rx="2" fill="#fff" fill-opacity="0.25"/>
    <rect x="${x + 14}" y="${y + 266}" width="54" height="4" rx="2" fill="#fff"/>
  </g>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M44 0H0V44" fill="none" stroke="#fff" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
    <radialGradient id="fade" cx="0.5" cy="0.4" r="0.7">
      <stop offset="0.3" stop-color="${BG}" stop-opacity="0"/><stop offset="1" stop-color="${BG}" stop-opacity="1"/>
    </radialGradient>
    <radialGradient id="glow" cx="0.82" cy="0.5" r="0.4">
      <stop offset="0" stop-color="${VOLT}" stop-opacity="0.16"/><stop offset="1" stop-color="${VOLT}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="c1" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3b1d6e"/><stop offset="1" stop-color="#0f0a1f"/></linearGradient>
    <linearGradient id="c2" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#0d3b4f"/><stop offset="1" stop-color="#071419"/></linearGradient>
    <linearGradient id="c3" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#5a1a1a"/><stop offset="1" stop-color="#160808"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="${BG}"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  <rect width="100%" height="100%" fill="url(#fade)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>

  ${clip(800, 190, -9, 'c1', '', '')}
  ${clip(1000, 190, 9, 'c3', '', '')}
  ${clip(900, 160, 0, 'c2', 'I WAS WRONG', 'ABOUT MONEY')}

  <text x="80" y="200" font-family="${font}" font-weight="900" font-size="112" letter-spacing="-5" fill="#f6f6f2">2,000 clips</text>
  <text x="80" y="310" font-family="${font}" font-weight="900" font-size="112" letter-spacing="-5" fill="#f6f6f2">a month.</text>
  <text x="80" y="398" font-family="${font}" font-weight="900" font-size="68" letter-spacing="-2.5" fill="#f6f6f2">5 pages. <tspan fill="${VOLT}">$300.</tspan></text>
  <text x="80" y="456" font-family="${font}" font-weight="600" font-size="28" fill="#c8c8cf">Instagram + YouTube · Free sample clips first</text>

  <rect x="80" y="514" width="52" height="52" rx="16" fill="${VOLT}"/>
  <text x="106" y="551" text-anchor="middle" font-family="${font}" font-weight="900" font-size="28" fill="${BG}">H</text>
  <text x="150" y="547" font-family="${font}" font-weight="700" font-size="26" fill="#f6f6f2">Hemant Mahato <tspan fill="#8f8f99" font-weight="500">· Short-form clipping</tspan></text>
</svg>`

await sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toFile('public/media/og-clipping.jpg')
console.log('wrote public/media/og-clipping.jpg')

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="18" fill="${VOLT}"/>
  <path d="M19 16h8v12h10V16h8v32h-8V35H27v13h-8z" fill="${BG}"/>
</svg>
`
await writeFile('public/clips-icon.svg', icon)
await sharp(Buffer.from(icon.replace('rx="18"', 'rx="0"'))).resize(180, 180).png().toFile('public/clips-touch-icon.png')
console.log('wrote public/clips-icon.svg, public/clips-touch-icon.png')
