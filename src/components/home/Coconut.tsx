/** Original illustration: a husked coconut sprouting a green shoot. */
export default function Coconut({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 330" className={className} role="img" aria-label="Trái dừa nảy mầm">
      <defs>
        <radialGradient id="husk" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#c98a4b" />
          <stop offset="0.55" stopColor="#8a5226" />
          <stop offset="1" stopColor="#4e2d12" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3f06a" />
          <stop offset="1" stopColor="#5f9a1a" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="312" rx="86" ry="12" fill="#081a36" opacity="0.14" />
      {/* sprout */}
      <path d="M128 210 C 120 150 126 90 140 20 C 152 80 150 150 134 214 Z" fill="url(#leaf)" />
      <path d="M134 120 C 168 96 196 70 214 30 C 214 80 186 118 138 140 Z" fill="url(#leaf)" opacity="0.92" />
      <path d="M130 140 C 96 118 70 96 52 58 C 56 100 84 132 128 156 Z" fill="url(#leaf)" opacity="0.85" />
      {/* nut */}
      <ellipse cx="130" cy="252" rx="96" ry="66" fill="url(#husk)" />
      {[...Array(14)].map((_, i) => {
        const a = (i / 14) * Math.PI * 2
        return (
          <path
            key={i}
            d={`M${130 + Math.cos(a) * 20} ${252 + Math.sin(a) * 14} L${130 + Math.cos(a) * 92} ${252 + Math.sin(a) * 62}`}
            stroke="#3a210c"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
        )
      })}
      <circle cx="112" cy="238" r="7" fill="#2b1708" opacity="0.7" />
      <circle cx="146" cy="238" r="7" fill="#2b1708" opacity="0.7" />
      <circle cx="129" cy="258" r="6" fill="#2b1708" opacity="0.7" />
    </svg>
  )
}
