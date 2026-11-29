/** Hand-torn paper edge (our own generated path). Place at a section boundary and set `fill` to the next section's colour. */
function tornPath(seed: number, width = 1440, height = 40) {
  let s = seed
  const rnd = () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
  const pts: string[] = [`M0 ${height}`, `L0 ${height * 0.5}`]
  for (let x = 0; x <= width; x += 18) {
    const y = height * 0.35 + Math.sin(x / 90) * 6 + rnd() * height * 0.35
    pts.push(`L${x} ${y.toFixed(1)}`)
  }
  pts.push(`L${width} ${height}`, 'Z')
  return pts.join(' ')
}

export default function TornEdge({
  fill = 'var(--color-sand-50)',
  flip = false,
  seed = 7,
  className = '',
}: {
  fill?: string
  flip?: boolean
  seed?: number
  className?: string
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={`block h-6 w-full sm:h-10 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path d={tornPath(seed)} fill={fill} />
    </svg>
  )
}
