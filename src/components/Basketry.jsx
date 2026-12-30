/**
 * Generated pattern based on the coiled baskets of the region, seen from above.
 * Stands in wherever a place has no licensed photograph yet. Each ring is one
 * coil; coloured stitches step wider and narrower ring by ring to form diamonds.
 */
const PALETTES = [
  { ground: '#ecd9ae', a: '#a3122a', b: '#1d4d31' },
  { ground: '#a3122a', a: '#f3c9c4', b: '#14261b' },
  { ground: '#1d4d31', a: '#ecd9ae', b: '#e0808c' },
  { ground: '#f0b9b9', a: '#1d4d31', b: '#a3122a' },
]

function hash(text) {
  let h = 7
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

const COIL = 11

function Basketry({ seed = 'jimma', className = '' }) {
  const h = hash(seed)
  const { ground, a, b } = PALETTES[h % PALETTES.length]
  const sectors = [10, 12, 14, 16][(h >>> 4) % 4]
  const period = [8, 10, 12][(h >>> 7) % 3]
  const cx = [90, 200, 310][(h >>> 9) % 3]
  const cy = [70, 150, 230][(h >>> 12) % 3]

  const rings = Array.from({ length: 38 }, (_, i) => {
    const r = COIL * (i + 0.5)
    const arc = (2 * Math.PI * r) / sectors
    const wave = 1 - Math.abs(((i % period) / period) * 2 - 1)
    return { i, r, arc, fill: arc * (0.06 + wave * 0.62), odd: Math.floor(i / period) % 2 === 1 }
  })

  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="400" height="300" fill={ground} />
      <g fill="none" strokeWidth={COIL}>
        {rings.map(({ i, r, arc, fill, odd }) => (
          <g key={i}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              stroke={odd ? b : a}
              strokeDasharray={`${fill} ${arc - fill}`}
              strokeDashoffset={fill / 2 + (odd ? arc / 2 : 0)}
            />
            <circle cx={cx} cy={cy} r={r} stroke="#000" strokeOpacity="0.09" strokeDasharray="0.9 2.6" />
            <circle cx={cx} cy={cy} r={r + COIL / 2} stroke="#000" strokeOpacity="0.2" strokeWidth="0.9" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default Basketry
