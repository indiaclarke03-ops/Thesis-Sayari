import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, select, zoom, zoomIdentity,
  type Simulation, type SimulationNodeDatum, type ZoomBehavior, type ZoomTransform,
} from 'd3'
import { EDGE_LABEL, NODE_TYPE_SHORT, edgeColor, edgeKey, edgeMeasure, isTrade, nodeHref, radius, type NLink, type NNode, type Network } from './model'
import { usePrefersReducedMotion } from './useReducedMotion'

interface SimNode extends SimulationNodeDatum { id: string; r: number }
interface SimLink { source: string | SimNode; target: string | SimNode; trade: boolean }

type Tip = { x: number; y: number; up?: boolean; node?: NNode; link?: NLink }

const MAX_LABEL = 26
const short = (s: string) => (s.length > MAX_LABEL ? s.slice(0, MAX_LABEL - 1) + '…' : s)

/** Shapes carry node type (legend mirrors them); copper ring marks funded groups (all 82 groups are thesis-funded). */
export function NodeMark({ n, x, y, k = 1 }: { n: NNode; x: number; y: number; k?: number }) {
  const r = radius(n) * k
  switch (n.type) {
    case 'group': return <circle cx={x} cy={y} r={r} className="nw-n nw-n--group" />
    case 'lender': return <rect x={x - r * 0.8} y={y - r * 0.8} width={r * 1.6} height={r * 1.6} rx={2} transform={`rotate(45 ${x} ${y})`} className="nw-n nw-n--lender" />
    case 'body': return <rect x={x - r} y={y - r} width={r * 2} height={r * 2} rx={1} className="nw-n nw-n--body" />
    case 'litigant_parent': return <circle cx={x} cy={y} r={r} className="nw-n nw-n--litigant" />
    case 'country': return <path d={`M${x},${y - r * 1.15} L${x + r},${y + r * 0.75} L${x - r},${y + r * 0.75} Z`} className="nw-n nw-n--country" />
    case 'official': return <circle cx={x} cy={y} r={r} className="nw-n nw-n--official" />
  }
}

export function NetworkGraph({ net, visibleLinks, focusId, width, height, describe }: {
  net: Network; visibleLinks: NLink[]; focusId: string | null; width: number; height: number; describe: string
}) {
  const reduced = usePrefersReducedMotion()
  const navigate = useNavigate()
  const svgRef = useRef<SVGSVGElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const [, setVersion] = useState(0)
  const [settled, setSettled] = useState(false)
  const [t, setT] = useState<ZoomTransform>(zoomIdentity)
  const [hover, setHover] = useState<string | null>(null)
  const [tip, setTip] = useState<Tip | null>(null)
  const interacted = useRef(false)

  const byId = useMemo(() => new Map(net.nodes.map((n) => [n.id, n])), [net])

  /* ---- layout: computed once on the full graph so filtering never moves a node */
  const sim = useMemo(() => {
    const nodes: SimNode[] = net.nodes.map((n) => ({ id: n.id, r: radius(n) }))
    const links: SimLink[] = net.links.map((l) => ({ source: l.source, target: l.target, trade: isTrade(l.type) }))
    const s: Simulation<SimNode, SimLink> = forceSimulation(nodes)
      .force('link', forceLink<SimNode, SimLink>(links).id((d) => d.id).distance((l) => (l.trade ? 48 : 34)).strength((l) => (l.trade ? 0.2 : 0.45)))
      .force('charge', forceManyBody<SimNode>().strength((d) => -22 - d.r * 5).distanceMax(340))
      .force('collide', forceCollide<SimNode>((d) => d.r + 2.5))
      .force('x', forceX(0).strength(0.025))
      .force('y', forceY(0).strength(0.11))
      .stop()
    return { s, nodes, idx: new Map(nodes.map((n) => [n.id, n])) }
  }, [net])

  useEffect(() => {
    const { s } = sim
    s.alpha(1)
    if (reduced) {
      // Static layout: tick synchronously to rest, no animation.
      for (let i = 0; i < 320; i++) s.tick()
      setVersion((v) => v + 1); setSettled(true)
      return () => { s.stop() }
    }
    for (let i = 0; i < 40; i++) s.tick()
    setVersion((v) => v + 1)
    let raf = 0
    s.alphaDecay(0.04)
    s.on('tick', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; setVersion((v) => v + 1) }) })
    s.on('end', () => { setSettled(true); setVersion((v) => v + 1) })
    s.restart()
    return () => { s.stop(); s.on('tick', null).on('end', null); cancelAnimationFrame(raf) }
  }, [sim, reduced])

  /* ---- zoom */
  const zb = useMemo<ZoomBehavior<SVGSVGElement, unknown>>(() => zoom<SVGSVGElement, unknown>()
    .scaleExtent([0.25, 8])
    // Plain wheel scrolls the page; ctrl/⌘ + wheel (and trackpad pinch) zooms.
    .filter((e: Event) => (e.type === 'wheel' ? (e as WheelEvent).ctrlKey || (e as WheelEvent).metaKey : !(e as MouseEvent).button))
    .on('zoom', (e) => { setT(e.transform); if (e.sourceEvent) interacted.current = true }), [])
  useEffect(() => {
    const el = svgRef.current!
    select(el).call(zb).on('dblclick.zoom', null)
    return () => { select(el).on('.zoom', null) }
  }, [zb])

  const visibleIds = useMemo(() => {
    const s = new Set<string>()
    for (const l of visibleLinks) { s.add(l.source); s.add(l.target) }
    return s
  }, [visibleLinks])

  const neighbours = useCallback((id: string) => {
    const s = new Set<string>([id])
    for (const l of visibleLinks) { if (l.source === id) s.add(l.target); else if (l.target === id) s.add(l.source) }
    return s
  }, [visibleLinks])

  const fit = useCallback((ids: Set<string>, animate: boolean) => {
    const pts = [...ids].map((id) => sim.idx.get(id)).filter((p): p is SimNode => !!p && p.x != null)
    if (!pts.length || !svgRef.current) return
    const pad = 36
    const x0 = Math.min(...pts.map((p) => p.x! - p.r)), x1 = Math.max(...pts.map((p) => p.x! + p.r))
    const y0 = Math.min(...pts.map((p) => p.y! - p.r)), y1 = Math.max(...pts.map((p) => p.y! + p.r))
    const k = Math.max(0.25, Math.min(3, Math.min((width - pad * 2) / Math.max(1, x1 - x0), (height - pad * 2) / Math.max(1, y1 - y0))))
    const next = zoomIdentity.translate(width / 2 - k * (x0 + x1) / 2, height / 2 - k * (y0 + y1) / 2).scale(k)
    const sel = select(svgRef.current)
    if (animate && !reduced) sel.transition().duration(450).call(zb.transform, next)
    else sel.call(zb.transform, next)
  }, [sim, width, height, zb, reduced])

  // Fit when the layout first appears, when it settles, and whenever the filter or focus changes.
  const fitTarget = useMemo(() => (focusId && visibleIds.has(focusId) ? neighbours(focusId) : visibleIds), [focusId, visibleIds, neighbours])
  const firstFit = useRef(false)
  useLayoutEffect(() => {
    if (!firstFit.current && sim.nodes[0].x != null) { firstFit.current = true; fit(fitTarget, false) }
  })
  useEffect(() => { if (settled && !interacted.current) fit(fitTarget, false) }, [settled]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (firstFit.current) { interacted.current = false; fit(fitTarget, true) } }, [fitTarget, width, height]) // eslint-disable-line react-hooks/exhaustive-deps

  /* ---- emphasis */
  const active = hover ?? (focusId && visibleIds.has(focusId) ? focusId : null)
  const hot = useMemo(() => (active ? neighbours(active) : null), [active, neighbours])

  /* ---- screen positions (zoom spreads nodes; marks keep a readable size) */
  const k = t.k
  const mk = Math.max(0.7, Math.min(1.6, Math.sqrt(k)))
  const P = (id: string) => { const p = sim.idx.get(id)!; return { x: t.applyX(p.x ?? 0), y: t.applyY(p.y ?? 0) } }

  /* ---- labels: large nodes only, plus the active node and its neighbours; greedy collision avoidance */
  const labels = (() => {
    const cand: { n: NNode; pri: number }[] = []
    for (const n of net.nodes) {
      if (!visibleIds.has(n.id)) continue
      let pri = -1
      if (hot?.has(n.id)) pri = n.id === active ? 100 : 50 + radius(n)
      else if (hot) pri = -1
      else if (n.type === 'lender') pri = 40
      else if (n.type === 'group' && (n.t1 ?? 0) >= 200) pri = 20 + radius(n)
      else if (n.type === 'litigant_parent') pri = 15
      if (pri >= 0) cand.push({ n, pri })
    }
    cand.sort((a, b) => b.pri - a.pri)
    const placed: { x0: number; y0: number; x1: number; y1: number }[] = []
    const out: { n: NNode; x: number; y: number; anchor: 'start' | 'end'; text: string }[] = []
    const hit = (b: { x0: number; y0: number; x1: number; y1: number }) => placed.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0)
    for (const { n } of cand) {
      const p = P(n.id); const r = radius(n) * mk
      const text = short(n.label); const w = text.length * 6.4 + 4
      if (p.x < -50 || p.x > width + 50 || p.y < 0 || p.y > height) continue
      const right = { x0: p.x + r + 3, y0: p.y - 8, x1: p.x + r + 3 + w, y1: p.y + 7 }
      const left = { x0: p.x - r - 3 - w, y0: p.y - 8, x1: p.x - r - 3, y1: p.y + 7 }
      const okR = !hit(right) && right.x1 < width, okL = !hit(left) && left.x0 > 0
      if (okR) { placed.push(right); out.push({ n, x: right.x0, y: p.y + 4, anchor: 'start', text }) }
      else if (okL) { placed.push(left); out.push({ n, x: left.x1, y: p.y + 4, anchor: 'end', text }) }
      if (out.length > 40) break
    }
    return out
  })() // recomputed every render (positions move during layout and zoom)

  const at = (e: React.PointerEvent | React.MouseEvent) => {
    const r = boxRef.current!.getBoundingClientRect()
    const y = e.clientY - r.top
    return { x: Math.max(4, Math.min(e.clientX - r.left + 14, width - 310)), y: y > height * 0.5 ? y - 12 : y + 14, up: y > height * 0.5 }
  }
  const go = (n: NNode) => { const h = nodeHref(n); if (h) navigate(h) }
  const zoomBy = (f: number) => { if (svgRef.current) { interacted.current = true; select(svgRef.current).call(zb.scaleBy, f) } }

  const drawn = visibleLinks
  return (
    <div className="nw-stage" ref={boxRef} onMouseLeave={() => { setHover(null); setTip(null) }}>
      <div className="nw-zoom" role="group" aria-label="Zoom">
        <button type="button" className="btn" onClick={() => zoomBy(1.4)} aria-label="Zoom in">+</button>
        <button type="button" className="btn" onClick={() => zoomBy(1 / 1.4)} aria-label="Zoom out">−</button>
        <button type="button" className="btn" onClick={() => fit(fitTarget, true)}>Fit</button>
      </div>
      <svg ref={svgRef} width={width} height={height} className="nw-svg" role="group" aria-labelledby="nw-svg-t nw-svg-d">
        <title id="nw-svg-t">Network of funded groups, public bodies, lenders, countries and named office-holders</title>
        <desc id="nw-svg-d">{describe} The table view lists every link shown.</desc>
        <rect width={width} height={height} className="nw-bg" onClick={() => { setHover(null); setTip(null) }} />
        <g className={`nw-links${hot ? ' has-hot' : ''}`}>
          {drawn.map((l, i) => {
            const a = P(l.source), b = P(l.target)
            const key = edgeKey(l)
            const on = hot ? hot.has(l.source) && hot.has(l.target) && (l.source === active || l.target === active) : false
            return (
              <g key={i} className={`nw-l${on ? ' is-on' : ''}${isTrade(l.type) ? ' is-trade' : ''}${l.type === 'ships to' ? ' is-ships' : ''}${key === 'owns' ? ' is-owns' : ''}`}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={edgeColor(key)} />
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="nw-lhit"
                  onPointerMove={(e) => setTip({ ...at(e), link: l })} onPointerLeave={() => setTip(null)} />
              </g>
            )
          })}
        </g>
        <g className="nw-nodes">
          {net.nodes.map((n) => {
            if (!visibleIds.has(n.id)) return null
            const p = P(n.id)
            const dim = hot && !hot.has(n.id)
            const href = nodeHref(n)
            const labelled = n.type === 'lender' || n.type === 'litigant_parent' || (n.type === 'group' && (n.t1 ?? 0) >= 200)
            return (
              <g key={n.id} className={`nw-node${dim ? ' is-dim' : ''}${n.id === active ? ' is-active' : ''}${href ? ' is-link' : ''}`}
                 tabIndex={labelled ? 0 : -1} role={href ? 'link' : 'img'}
                 aria-label={`${n.label}, ${NODE_TYPE_SHORT[n.type]}${href ? '. Press Enter to open its page.' : ''}`}
                 onPointerEnter={() => setHover(n.id)} onPointerLeave={() => setHover(null)}
                 onPointerMove={(e) => setTip({ ...at(e), node: n })}
                 onFocus={() => { setHover(n.id); setTip({ x: Math.max(4, Math.min(p.x + 16, width - 310)), y: p.y > height * 0.5 ? p.y - 16 : p.y + 16, up: p.y > height * 0.5, node: n }) }}
                 onBlur={() => { setHover(null); setTip(null) }}
                 onClick={() => go(n)} onKeyDown={(e) => { if (e.key === 'Enter') go(n) }}>
                <circle cx={p.x} cy={p.y} r={Math.max(12, radius(n) * mk + 4)} className="nw-nhit" />
                <NodeMark n={n} x={p.x} y={p.y} k={mk} />
              </g>
            )
          })}
        </g>
        <g className="nw-labels" aria-hidden="true">
          {labels.map((L) => (
            <text key={L.n.id} x={L.x} y={L.y} textAnchor={L.anchor} className={`nw-label${L.n.id === active ? ' is-active' : ''}${L.n.type === 'group' ? ' is-group' : ''}`}>{L.text}</text>
          ))}
        </g>
      </svg>
      {tip && <NetTip tip={tip} byId={byId} links={visibleLinks} />}
      <p className="nw-hint muted">Drag to pan · ctrl/⌘ + scroll or pinch to zoom · click a group, body or country to open its page</p>
    </div>
  )
}

function NetTip({ tip, byId, links }: { tip: Tip; byId: Map<string, NNode>; links: NLink[] }) {
  if (tip.link) {
    const l = tip.link; const a = byId.get(l.source)!, b = byId.get(l.target)!
    const m = edgeMeasure(l)
    return (
      <div className="ct-tip nw-tip" style={{ left: tip.x, top: tip.y, transform: tip.up ? 'translateY(-100%)' : undefined }} role="status">
        {m && <span className="ct-tip__money num">{m}</span>}
        <b>{a.label} <span className="nw-tip__rel">{EDGE_LABEL[l.type] ?? l.type}</span> {b.label}</b>
        {l.relation && <span className="ct-tip__sub">{l.relation}</span>}
        <span className="ct-tip__prov">Grade {l.grade} · {l.confidence} confidence · {l.source_label}</span>
      </div>
    )
  }
  const n = tip.node!
  const mine = links.filter((l) => l.source === n.id || l.target === n.id)
  const counts = new Map<string, number>()
  for (const l of mine) counts.set(l.type, (counts.get(l.type) ?? 0) + 1)
  return (
    <div className="ct-tip nw-tip" style={{ left: tip.x, top: tip.y, transform: tip.up ? 'translateY(-100%)' : undefined }} role="status">
      <b>{n.label}</b>
      <span className="ct-tip__sub">{NODE_TYPE_SHORT[n.type]}{n.tier ? ` · Tier ${n.tier}` : ''}</span>
      {n.type === 'group' && n.t1 != null && (
        <span className="ct-tip__money num">US${n.t1.toLocaleString('en-US', { maximumFractionDigits: 1 })}m <small>thesis Tier 1, 2024 prices (lower bound)</small></span>
      )}
      {n.type === 'official' && <span>{n.office}<br /><span className="ct-tip__sub">{n.office_dates}</span></span>}
      <span className="nw-tip__counts">{[...counts].map(([k, v]) => `${v} × ${k}`).join(' · ') || 'No links under the current filters'}</span>
      <ul className="nw-tip__list">
        {mine.slice(0, 6).map((l, i) => {
          const other = byId.get(l.source === n.id ? l.target : l.source)!
          return (
            <li key={i}><i style={{ borderColor: edgeColor(edgeKey(l)) }} />
              {l.source === n.id ? `${EDGE_LABEL[l.type] ?? l.type} ${other.label}` : `${other.label} ${EDGE_LABEL[l.type] ?? l.type} it`}
              <span className="ct-tip__sub"> · {l.grade}, {l.confidence} · {l.source_label}</span></li>
          )
        })}
        {mine.length > 6 && <li className="ct-tip__sub">and {mine.length - 6} more (see the table view)</li>}
      </ul>
      {nodeHref(n) && <span className="ct-tip__prov">Click to open its page</span>}
    </div>
  )
}
