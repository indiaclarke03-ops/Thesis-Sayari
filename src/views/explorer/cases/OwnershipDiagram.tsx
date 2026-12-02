import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { OwnershipEdge } from '../../../data/types'
import { Provenance } from '../../../components/Provenance'

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i').toLowerCase().replace(/[^a-z0-9]/g, '')

interface ONode { key: string; name: string; type: string; level: number; row: number; funded: boolean; jurisdiction: string | null }
interface OEdge { from: string; to: string; e: OwnershipEdge; deals: Set<string> }

function build(edges: OwnershipEdge[]) {
  const nodes = new Map<string, ONode>()
  const add = (name: string, type: string, j: string | null) => {
    const k = norm(name)
    if (!nodes.has(k)) nodes.set(k, { key: k, name, type, level: 0, row: 0, funded: false, jurisdiction: j })
    return k
  }
  const out = new Map<string, OEdge>()
  for (const e of edges) {
    const c = add(e.child, 'company', null), p = add(e.parent, e.parent_type, e.jurisdiction)
    if (c === p) continue
    if (e.hop === 1 && e.deal_id) nodes.get(c)!.funded = true
    const k = `${p}>${c}`
    const prev = out.get(k)
    const better = !prev || (prev.e.pct == null && e.pct != null) || (prev.e.confidence === 'medium' && e.confidence === 'high')
    const deals = prev?.deals ?? new Set<string>()
    for (const d of (e.deal_id ?? '').split(';').filter(Boolean)) deals.add(d)
    out.set(k, { from: p, to: c, e: better ? e : prev!.e, deals })
  }
  // Longest path to an operating company: owners on the left, funded borrowers on the right.
  const kids = new Map<string, string[]>()
  for (const x of out.values()) kids.set(x.from, [...(kids.get(x.from) ?? []), x.to])
  const memo = new Map<string, number>()
  const level = (k: string, seen: Set<string>): number => {
    if (memo.has(k)) return memo.get(k)!
    if (seen.has(k)) return 0
    seen.add(k)
    const l = Math.max(-1, ...(kids.get(k) ?? []).map((c) => level(c, seen))) + 1
    seen.delete(k); memo.set(k, l); return l
  }
  for (const n of nodes.values()) n.level = level(n.key, new Set())
  const maxL = Math.max(0, ...[...nodes.values()].map((n) => n.level))
  // Order rows: sinks alphabetically (funded first), then each column by the mean row of the nodes it owns.
  const cols: ONode[][] = Array.from({ length: maxL + 1 }, () => [])
  for (const n of nodes.values()) cols[n.level].push(n)
  cols[0].sort((a, b) => Number(b.funded) - Number(a.funded) || a.name.localeCompare(b.name)).forEach((n, i) => (n.row = i))
  for (let l = 1; l <= maxL; l++) {
    const bary = (n: ONode) => { const ks = (kids.get(n.key) ?? []).map((k) => nodes.get(k)!.row); return ks.length ? ks.reduce((a, b) => a + b, 0) / ks.length : 0 }
    cols[l].sort((a, b) => bary(a) - bary(b)).forEach((n, i) => (n.row = i))
  }
  return { nodes, edges: [...out.values()], cols, maxL }
}

const typeClass = (t: string) => (t === 'person_private' ? 'is-private' : t === 'state_body' ? 'is-state' : t === 'fund' ? 'is-fund' : '')
const pctText = (e: OwnershipEdge) => (e.pct != null ? `${e.pct.toLocaleString('en-US', { maximumFractionDigits: 2 })}%` : 'share not given')

export function OwnershipDiagram({ edges, groupName }: { edges: OwnershipEdge[]; groupName: string }) {
  const g = useMemo(() => build(edges), [edges])
  const wrap = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(900)
  const [mode, setMode] = useState<'diagram' | 'table'>('diagram')
  const [hot, setHot] = useState<string | null>(null)
  useLayoutEffect(() => {
    if (!wrap.current) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(wrap.current); return () => ro.disconnect()
  }, [mode])

  const ROW = 46, TOP = 26
  const nCols = g.maxL + 1
  const colW = w / nCols
  const boxW = Math.min(230, colW - 44)
  const rows = Math.max(...g.cols.map((c) => c.length))
  const colH = (l: number) => g.cols[l].length * ROW
  const H = rows * ROW + TOP + 8
  const pos = (n: ONode) => {
    const x = (g.maxL - n.level) * colW + (colW - boxW) / 2
    const y = TOP + (rows * ROW - colH(n.level)) / 2 + n.row * ROW + ROW / 2
    return { x, y }
  }
  const chars = Math.floor((boxW - 14) / 6.4)
  const cut = (s: string) => (s.length > chars ? s.slice(0, chars - 1) + '…' : s)
  const useDiagram = mode === 'diagram' && w >= 640

  return (
    <div className="cs-owndiag">
      <div className="controls">
        <div className="seg" role="group" aria-label="Ownership view">
          <button type="button" aria-pressed={mode === 'diagram'} onClick={() => setMode('diagram')}>Diagram</button>
          <button type="button" aria-pressed={mode === 'table'} onClick={() => setMode('table')}>Table</button>
        </div>
        <span className="muted own-count num">{g.edges.length} ownership links, {g.nodes.size} entities</span>
      </div>
      <div ref={wrap}>
        {useDiagram ? (
          <svg width={w} height={H} className="own-svg" role="img" aria-label={`Ownership of ${groupName}: owners on the left, funded borrowers on the right. The table view lists every link with its source.`}
               onMouseLeave={() => setHot(null)}>
            {Array.from({ length: nCols }, (_, i) => (
              <text key={i} x={i * colW + colW / 2} y={12} textAnchor="middle" className="own-colhead">
                {i === nCols - 1 ? 'Funded or operating company' : i === 0 ? 'Ultimate owner found' : 'Holding layer'}
              </text>
            ))}
            {g.edges.map((x, i) => {
              const a = pos(g.nodes.get(x.from)!), b = pos(g.nodes.get(x.to)!)
              const x0 = a.x + boxW, x1 = b.x, m = (x0 + x1) / 2
              const on = hot && (x.from === hot || x.to === hot)
              return (
                <g key={i} className={`own-e${on ? ' is-on' : ''}${hot && !on ? ' is-dim' : ''}`}>
                  <path d={`M${x0},${a.y} C${m},${a.y} ${m},${b.y} ${x1},${b.y}`} className={x.e.pct == null ? 'is-nopct' : ''} />
                  <text x={x1 - 6} y={b.y - 6} textAnchor="end" className="own-pct">{x.e.pct != null ? pctText(x.e) : ''}</text>
                </g>
              )
            })}
            {[...g.nodes.values()].map((n) => {
              const p = pos(n)
              const dim = hot && hot !== n.key && !g.edges.some((x) => (x.from === hot && x.to === n.key) || (x.to === hot && x.from === n.key))
              return (
                <g key={n.key} className={`own-n ${typeClass(n.type)}${n.funded ? ' is-funded' : ''}${dim ? ' is-dim' : ''}`} tabIndex={0}
                   onMouseEnter={() => setHot(n.key)} onFocus={() => setHot(n.key)} onBlur={() => setHot(null)}
                   aria-label={`${n.name}${n.funded ? ', borrower in a thesis Tier 1 deal' : ''}${n.jurisdiction ? `, ${n.jurisdiction}` : ''}`}>
                  <title>{n.name}</title>
                  <rect x={p.x} y={p.y - 15} width={boxW} height={30} rx={4} />
                  <text x={p.x + 8} y={p.y + 4} className="own-label">{cut(n.name)}</text>
                </g>
              )
            })}
          </svg>
        ) : (
          <div className="tablewrap" tabIndex={0} role="region" aria-label={`Ownership links for ${groupName}`}>
            <table className="table">
              <thead><tr><th scope="col">Owner</th><th scope="col">Share</th><th scope="col">Owned company</th><th scope="col">As of</th><th scope="col">Evidence</th></tr></thead>
              <tbody>
                {[...g.edges].sort((a, b) => g.nodes.get(b.from)!.level - g.nodes.get(a.from)!.level).map((x, i) => (
                  <tr key={i}>
                    <td>{g.nodes.get(x.from)!.name}{x.e.jurisdiction && <div className="ct-small">{x.e.jurisdiction}{x.e.offshore ? ' · offshore layer' : ''}</div>}</td>
                    <td className="num">{pctText(x.e)}</td>
                    <td>{g.nodes.get(x.to)!.name}{g.nodes.get(x.to)!.funded && <div className="ct-small">thesis borrower{x.deals.size ? `: ${[...x.deals].join(', ')}` : ''}</div>}</td>
                    <td className="ct-small">{x.e.as_of ?? 'not given'}</td>
                    <td className="own-ev"><span className={`badge badge--${x.e.grade.toLowerCase()}`}>{x.e.grade}</span> {x.e.confidence}
                      <Provenance grade={x.e.grade} confidence={x.e.confidence} source={x.e.source} date={x.e.as_of} logId="M1 / S004" extra={{ Jurisdiction: x.e.jurisdiction, Offshore: x.e.offshore ? 'yes' : undefined }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <ul className="ct-legend own-legend" aria-label="Legend">
        <li><i className="own-k own-k--funded" /> Borrower in a thesis Tier 1 deal</li>
        <li><i className="own-k" /> Company</li>
        <li><i className="own-k own-k--state" /> State body</li>
        <li><i className="own-k own-k--fund" /> Fund</li>
        <li><i className="own-k own-k--private" /> Private individuals (counted, never named)</li>
        <li><i className="own-line" /> Ownership (label: share held; no label: share not given)</li>
      </ul>
    </div>
  )
}
