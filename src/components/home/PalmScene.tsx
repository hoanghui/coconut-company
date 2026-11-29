/**
 * Original aerial-canopy artwork: coconut palm crowns seen from above with a river winding
 * through them. Generated from a seeded PRNG so it is stable between renders. Used as the
 * hero backdrop until real drone photography is uploaded in the CMS.
 */
const W = 1440
const H = 760

// Cubic Bézier segments of the river centre-line (x0,y0, c1, c2, x1,y1).
const RIVER: [number, number, number, number, number, number, number, number][] = [
  [690, -20, 640, 140, 780, 230, 710, 350],
  [710, 350, 650, 470, 520, 520, 760, 650],
  [760, 650, 900, 730, 1120, 700, 1240, 800],
]
const RIVER_D =
  `M${RIVER[0][0]} ${RIVER[0][1]} ` +
  RIVER.map((s) => `C${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]} ${s[7]}`).join(' ')

function riverPoints() {
  const pts: [number, number][] = []
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of RIVER) {
    for (let t = 0; t <= 1; t += 0.04) {
      const u = 1 - t
      pts.push([
        u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
        u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
      ])
    }
  }
  return pts
}

function makeRng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const GREENS = ['#1f5a1d', '#2a6b22', '#347a27', '#3f8a2c', '#4b9a33', '#235c1f']
const FROND = 'M0 0 C 10 -8 28 -11 46 -4 C 30 -1 12 3 0 0 Z'

function crowns(seed: number, count: number, minS: number, maxS: number, avoidRiver: boolean) {
  const rnd = makeRng(seed)
  const river = avoidRiver ? riverPoints() : []
  const out: { x: number; y: number; s: number; r: number; c: string }[] = []
  let guard = 0
  while (out.length < count && guard++ < count * 8) {
    const x = rnd() * W
    const y = rnd() * H
    const s = minS + rnd() * (maxS - minS)
    if (avoidRiver && river.some(([rx, ry]) => Math.hypot(rx - x, ry - y) < 52 + s * 14)) continue
    out.push({ x, y, s, r: rnd() * 360, c: GREENS[Math.floor(rnd() * GREENS.length)] })
  }
  // Paint far (small) crowns first so nearer ones overlap them.
  return out.sort((a, b) => a.s - b.s)
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <g id={id}>
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={FROND} fill="currentColor" transform={`rotate(${i * (360 / 11)}) scale(${1 + (i % 3) * 0.12})`} />
        ))}
        <circle r="5" fill="#173f14" />
      </g>
    </defs>
  )
}

export function PalmBack() {
  const list = crowns(11, 330, 0.55, 1.15, true)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width={W} height={H} fill="#1b4d1a" />
      <Defs id="crown-back" />
      {list.map((c, i) => (
        <use key={i} href="#crown-back" transform={`translate(${c.x.toFixed(0)} ${c.y.toFixed(0)}) rotate(${c.r.toFixed(0)}) scale(${c.s.toFixed(2)})`} style={{ color: c.c }} />
      ))}
      <path d={RIVER_D} fill="none" stroke="#2a5a1c" strokeWidth="86" strokeLinecap="round" opacity="0.55" />
      <path d={RIVER_D} fill="none" stroke="#8b5a2b" strokeWidth="64" strokeLinecap="round" />
      <path d={RIVER_D} fill="none" stroke="#b9823f" strokeWidth="38" strokeLinecap="round" opacity="0.85" />
      <path d={RIVER_D} fill="none" stroke="#d6a45e" strokeWidth="10" strokeLinecap="round" opacity="0.55" strokeDasharray="2 40" />
      <rect width={W} height={H} fill="url(#haze)" />
      <defs>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe0d0" stopOpacity="0.55" />
          <stop offset="0.28" stopColor="#cfe0d0" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/** Big foreground crowns hugging the corners — they move faster than the backdrop for depth. */
export function PalmFront() {
  const rnd = makeRng(5)
  const list = Array.from({ length: 9 }, (_, i) => {
    const left = i % 2 === 0
    return {
      x: left ? rnd() * 330 : W - rnd() * 330,
      y: H - 40 + rnd() * 120 - (i % 3) * 90,
      s: 3.2 + rnd() * 1.6,
      r: rnd() * 360,
      c: GREENS[i % GREENS.length],
    }
  })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <Defs id="crown-front" />
      {list.map((c, i) => (
        <use key={i} href="#crown-front" transform={`translate(${c.x.toFixed(0)} ${c.y.toFixed(0)}) rotate(${c.r.toFixed(0)}) scale(${c.s.toFixed(2)})`} style={{ color: c.c }} opacity="0.95" />
      ))}
    </svg>
  )
}
