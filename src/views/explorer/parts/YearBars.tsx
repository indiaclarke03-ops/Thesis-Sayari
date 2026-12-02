/** Compact year sparkbars for ONE kind of amount (thesis commitments, US$m 2024). Copper = thesis money only. */
export function YearBars({ items, label, color = 'var(--ch-thesis)', fmt = (v: number) => `US$${v.toFixed(1)}m` }: { items: { year: number; v: number }[]; label: string; color?: string; fmt?: (v: number) => string }) {
  if (!items.length) return null
  const by = new Map<number, number>()
  for (const i of items) by.set(i.year, (by.get(i.year) ?? 0) + i.v)
  const y0 = Math.min(...by.keys()), y1 = Math.max(...by.keys())
  const years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i)
  const max = Math.max(...by.values(), 1)
  const W = 100 / years.length
  return (
    <figure className="yb" aria-label={label}>
      <div className="yb-bars">
        {years.map((y) => {
          const v = by.get(y) ?? 0
          return (
            <span key={y} className="yb-col" style={{ width: `${W}%` }} title={`${y}: ${fmt(v)}`}>
              {v > 0 && <span className="yb-bar" style={{ height: `${Math.max(6, (v / max) * 100)}%`, background: color }} />}
            </span>
          )
        })}
      </div>
      <figcaption className="yb-axis num"><span>{y0}</span>{y1 !== y0 && <span>{y1}</span>}</figcaption>
      <span className="sr-only">{years.filter((y) => by.get(y)).map((y) => `${y}: ${fmt(by.get(y)!)}`).join('; ')}</span>
    </figure>
  )
}
