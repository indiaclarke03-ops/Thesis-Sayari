import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

interface Row { country_iso3: string; name: string; n_sources: number; depth_tier: string }
const CAP = 40
const MIX: Record<string, number> = { deep: 86, medium: 56, thin: 30, none: 0 }

/** All 100 countries ranked by number of country-specific sources: the spread in registry depth at a glance. */
export function RankedSources({ rows }: { rows: Row[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1000)
  const [hot, setHot] = useState<Row | null>(null)
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(ref.current); return () => ro.disconnect()
  }, [])
  const data = [...rows].sort((a, b) => b.n_sources - a.n_sources || a.name.localeCompare(b.name))
  const L = 30, R = 8, T = 22, H = 170, B = 20
  const iw = w - L - R
  const step = iw / data.length
  const bw = Math.max(1.5, Math.min(24, step - 2))
  const y = (n: number) => T + H - (Math.min(n, CAP) / CAP) * H
  const zeros = data.filter((d) => d.n_sources === 0)
  const z0 = L + (data.length - zeros.length) * step
  const label = new Set(['USA', 'CHN', 'GBR', 'MEX'])
  return (
    <figure className="rk" ref={ref}>
      <svg width={w} height={T + H + B + 14} role="img" aria-label="Countries ranked by number of country-specific Sayari sources: the United States 147, China 36, the United Kingdom 30, Mexico 22; most countries have under ten; seven have none. The table view lists every country."
           onMouseLeave={() => setHot(null)}>
        {[0, 10, 20, 30, 40].map((v) => (
          <g key={v}><line x1={L} x2={w - R} y1={y(v)} y2={y(v)} className="rk-grid" /><text x={L - 6} y={y(v) + 3.5} textAnchor="end" className="rk-tick">{v}</text></g>
        ))}
        {data.map((d, i) => {
          const x = L + i * step + (step - bw) / 2
          const mix = MIX[d.depth_tier] ?? 30
          return (
            <g key={d.country_iso3} onMouseEnter={() => setHot(d)} className={hot && hot !== d ? 'is-dim' : ''}>
              <rect x={L + i * step} y={T} width={step} height={H} fill="transparent" />
              {d.n_sources > 0 && <path d={`M${x},${y(0)} V${y(d.n_sources) + 2} q0,-2 2,-2 h${bw - 4} q2,0 2,2 V${y(0)} Z`}
                style={{ fill: `color-mix(in oklab, var(--ink) ${mix}%, var(--paper))` }} />}
              {d.n_sources > CAP && <path d={`M${x - 1},${y(CAP) + 10} l${bw / 2 + 1},-4 l${bw / 2 + 1},4`} className="rk-break" />}
              {label.has(d.country_iso3) && <text x={x + bw + 4} y={y(d.n_sources) + 10} className="rk-lab">{d.name.replace('Russian Federation', 'Russia')} {d.n_sources}{d.n_sources > CAP ? ' (bar cut)' : ''}</text>}
            </g>
          )
        })}
        {zeros.length > 0 && (
          <g>
            <line x1={z0} x2={w - R} y1={y(0) + 6} y2={y(0) + 6} className="rk-zero" />
            <text x={w - R} y={y(0) - 6} textAnchor="end" className="rk-lab">{zeros.length} with none</text>
          </g>
        )}
        <line x1={L} x2={w - R} y1={y(0)} y2={y(0)} className="rk-axis" />
        <text x={L} y={T + H + B} className="rk-tick">Most sources</text>
        <text x={w - R} y={T + H + B} textAnchor="end" className="rk-tick">Fewest</text>
      </svg>
      <figcaption className="rk-cap" aria-live="polite">
        {hot ? <><b><Link to={`/country/${hot.country_iso3}`}>{hot.name}</Link></b>: {hot.n_sources} country-specific source{hot.n_sources === 1 ? '' : 's'}, depth tier {hot.depth_tier}</>
          : <>Each column is one of the 100 countries scanned, shaded by depth tier (darker = deeper). Hover a column for its count.</>}
      </figcaption>
    </figure>
  )
}
