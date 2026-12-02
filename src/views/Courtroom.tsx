import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { Source } from '../data/types'
import { fmtUsd, useData } from '../data/load'
import { Provenance } from '../components/Provenance'
import './courtroom.css'

/* ------------------------------------------------------------------ data contracts (public/data/courtroom.json) */
interface Suit { id: number; plaintiff: string; filed: number | null; law: string; country: string; case: string; court: string
  grade?: string; confidence?: string; source?: Source; path?: string }
interface Funded { deal_id: string; company: string; lender: string; year: number; country: string; iso3: string | null; usd_m: number
  company_display: string; measure: string; relation: 'control' | 'joint' | 'minority'; relation_note: string; source_url: string; thesis_parent: string | null }
interface CGroup { parent: string; lawsuits: Suit[]; funded: Funded[]; first_filed: number | null; funding_years: number[] }
interface Weaker { parent: string; class: string; target: string | null; why: string; lawsuits: Suit[] }
interface Courtroom {
  headline: { c1: number; named_company_rows: number; unknown: number; groups: number; grade_a: number; high: number; lawsuits_total: number }
  groups: CGroup[]; weaker: Weaker[]; label_only: Suit[]; classes: Record<string, string>
}

/* ------------------------------------------------------------------ helpers */
// Legal-form suffixes are stripped only at the END of the name (after a comma or space), never inside words.
const SUFFIX = /[,\s]+(S\.?\s?A\.?\s?P\.?\s?I\.?|S\.?\s?A\.?\s?B\.?|S\.?\s?(?:de\s?)?R\.?\s?L\.?|S\.?\s?A\.?|SRL|SAPI|Incorporation|Inc\.?)(\s*(?:de\s*)?C\.?\s?V\.?)?\.?\s*$/i
const short = (s: string) => {
  let n = s.replace(/\(.*?\)/g, '').replace(/\s*[;:].*$/, '').replace(/\s{2,}/g, ' ').trim()
  for (let i = 0; i < 3; i++) n = n.replace(SUFFIX, '').trim()
  return n.replace(/[,.]$/, '')
}

interface LeftItem { key: string; name: string; years: number[]; suits: Suit[] }
function groupSuits(suits: Suit[]): LeftItem[] {
  const m = new Map<string, LeftItem>()
  for (const s of suits) {
    const n = short(s.plaintiff) || s.plaintiff
    const k = n.toLowerCase().replace(/[^a-z]/g, '').slice(0, 18)
    const it = m.get(k) ?? { key: k, name: n, years: [], suits: [] }
    it.suits.push(s); if (s.filed) it.years.push(s.filed); m.set(k, it)
  }
  return [...m.values()].sort((a, b) => b.suits.length - a.suits.length || a.name.localeCompare(b.name))
}

const LAW_SHORT: Record<string, string> = {
  'Labelling/ Transparency of ingredients': 'labelling',
  Taxation: 'tax',
  'Marketing/advertising restrictions': 'marketing',
  'Labelling/ Transparency of ingredients, Marketing/advertising restrictions': 'labelling + marketing',
  'Banning sale of unhealthy foods': 'sales ban',
}
const REL_TEXT = { control: 'controls', joint: 'jointly controls', minority: 'minority stake' }
const COUNTRY_SHORT: Record<string, string> = { 'Central Asia and Turkiye Region': 'Türkiye', 'Egypt, Arab Rep.': 'Egypt' }
const usePrefersReducedMotion = () => {
  const [r, set] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)'); const f = () => set(q.matches)
    q.addEventListener('change', f); return () => q.removeEventListener('change', f)
  }, [])
  return r
}

/* ------------------------------------------------------------------ tooltip */
type Tip = { x: number; y: number; kind: 'suit'; item: LeftItem; parent: string } | { x: number; y: number; kind: 'funded'; item: Funded; parent: string }

function TipBox({ tip }: { tip: Tip }) {
  return (
    <div className="ct-tip" style={{ left: tip.x, top: tip.y }} role="status">
      {tip.kind === 'suit' ? (
        <>
          <b>{tip.item.name}</b>
          <span className="ct-tip__sub">Part of {tip.parent} · {tip.item.suits.length} lawsuit{tip.item.suits.length > 1 ? 's' : ''}</span>
          <ul>
            {tip.item.suits.map((s) => (
              <li key={s.id}>{s.filed ?? 'n.d.'} · {s.country} · {LAW_SHORT[s.law] ?? s.law} · <span className="num">{s.case}</span></li>
            ))}
          </ul>
          <span className="ct-tip__prov">Ownership link: grade {tip.item.suits[0].grade}, {tip.item.suits[0].confidence} confidence · {tip.item.suits[0].source?.label}</span>
        </>
      ) : (
        <>
          <b>{tip.item.company_display}</b>
          <span className="ct-tip__sub">{tip.item.lender} {tip.item.year} · {COUNTRY_SHORT[tip.item.country] ?? tip.item.country}</span>
          <span className="ct-tip__money num">{fmtUsd(tip.item.usd_m)} <small>thesis {tip.item.measure}, 2024 prices</small></span>
          <span>{tip.parent} {REL_TEXT[tip.item.relation]}: {tip.item.relation_note}</span>
          <span className="ct-tip__prov">Thesis deal {tip.item.deal_id}: “{tip.item.company}”</span>
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ diagram */
const ROW_L = 26, ROW_R = 40, GAP = 30, HEAD = 34, Y0 = 2010, Y1 = 2026

interface Block { g: CGroup | null; weak?: Weaker; label?: Suit[]; left: LeftItem[]; top: number; h: number }

function Diagram({ data, showWeak, width }: { data: Courtroom; showWeak: boolean; width: number }) {
  const reduced = usePrefersReducedMotion()
  const [hot, setHot] = useState<string | null>(null)
  const [tip, setTip] = useState<Tip | null>(null)
  const [drawn, setDrawn] = useState(reduced)
  useEffect(() => { if (!reduced) { const t = requestAnimationFrame(() => setDrawn(true)); return () => cancelAnimationFrame(t) } }, [reduced])

  const W = width
  const leftW = W * 0.31, centerW = W * 0.24, rightW = W * 0.31
  const gap = (W - leftW - centerW - rightW) / 2
  const cx0 = leftW + gap, cx1 = cx0 + centerW, rx0 = cx1 + gap
  const maxUsd = Math.max(...data.groups.flatMap((g) => g.funded.map((f) => f.usd_m)))
  const barW = (v: number) => Math.max(3, (v / maxUsd) * (rightW * 0.42))
  const tx = (y: number) => cx0 + ((y - Y0) / (Y1 - Y0)) * centerW

  const blocks = useMemo(() => {
    const out: Block[] = []
    let y = HEAD
    for (const g of data.groups) {
      const left = groupSuits(g.lawsuits)
      const h = Math.max(left.length * ROW_L, g.funded.length * ROW_R, 84)
      out.push({ g, left, top: y, h }); y += h + GAP
    }
    if (showWeak) {
      for (const w of data.weaker) {
        const left = groupSuits(w.lawsuits)
        const h = Math.max(left.length * ROW_L, 60)
        out.push({ g: null, weak: w, left, top: y, h }); y += h + GAP
      }
      const left = groupSuits(data.label_only)
      const h = Math.max(left.length * ROW_L, 60)
      out.push({ g: null, label: data.label_only, left, top: y, h }); y += h + GAP
    }
    return { out, H: y }
  }, [data, showWeak])

  const curve = (x0: number, y0: number, x1: number, y1: number) => {
    const m = (x0 + x1) / 2
    return `M${x0},${y0} C${m},${y0} ${m},${y1} ${x1},${y1}`
  }
  const leave = () => { setHot(null); setTip(null) }
  const box = useRef<HTMLDivElement>(null)
  const at = (e: React.MouseEvent) => {
    const r = box.current!.getBoundingClientRect()
    return { x: Math.min(e.clientX - r.left + 14, W - 300), y: e.clientY - r.top + 12 }
  }

  return (
    <div className="ct-diagram" ref={box} onMouseLeave={leave}>
      <svg width={W} height={blocks.H} role="img" aria-labelledby="ct-svg-title ct-svg-desc" className={drawn ? 'is-drawn' : ''}>
        <title id="ct-svg-title">Lawsuits against food regulation linked to groups that received public development finance</title>
        <desc id="ct-svg-desc">
          Left: companies that sued governments over food regulation. Centre: their parent groups, with a timeline of lawsuit filing years and funding years.
          Right: borrowers in the thesis Tier 1 deals that the same parent controls, jointly controls, or holds a minority stake in. A table view of the same data is available.
        </desc>
        <text className="ct-colhead" x={leftW - 8} y={14} textAnchor="end">Went to court against food regulation</text>
        <text className="ct-colhead" x={cx0} y={14}>Parent group · 2010–2026</text>
        <text className="ct-colhead" x={rx0} y={14}>Received public development finance</text>

        {blocks.out.map((b, bi) => {
          const name = b.g?.parent ?? b.weak?.parent ?? 'Coca-Cola system label'
          const key = `${bi}-${name}`
          const dim = hot && hot !== key
          const midY = b.top + b.h / 2
          const lOff = (b.h - b.left.length * ROW_L) / 2
          const muted = !b.g
          return (
            <g key={key} className={`ct-block${dim ? ' is-dim' : ''}${muted ? ' is-weak' : ''}`}
               onMouseEnter={() => setHot(key)} onFocus={() => setHot(key)}>
              {/* left: litigants */}
              {b.left.map((it, i) => {
                const y = b.top + lOff + i * ROW_L + ROW_L / 2
                return (
                  <g key={it.key} tabIndex={0} className="ct-item"
                     aria-label={`${it.name}: ${it.suits.length} lawsuit${it.suits.length > 1 ? 's' : ''}, filed ${it.years.join(', ')}. Parent ${name}.`}
                     onMouseMove={(e) => setTip({ ...at(e), kind: 'suit', item: it, parent: name })}
                     onFocus={() => setTip({ x: leftW * 0.2, y: y + 14, kind: 'suit', item: it, parent: name })} onBlur={() => setTip(null)}>
                    <rect x={0} y={y - ROW_L / 2} width={leftW} height={ROW_L} className="ct-hit" />
                    <text x={leftW - 22} y={y + 4} textAnchor="end" className="ct-label">
                      {it.name.length > 34 ? it.name.slice(0, 33) + '…' : it.name}
                      <tspan className="ct-years" dx={8}>{it.years.length > 3 ? `${it.years.length}× ${Math.min(...it.years)}–${Math.max(...it.years)}` : it.years.join(', ')}</tspan>
                    </text>
                    <circle cx={leftW - 10} cy={y} r={4.5} className="ct-dot-sued" />
                    <path d={curve(leftW - 6, y, cx0 - 4, midY)} className={`ct-path ct-path--sued${muted ? ' ct-path--weak' : ''}`} pathLength={muted ? undefined : 1} />
                  </g>
                )
              })}

              {/* centre: parent + timeline */}
              <rect x={cx0 - 4} y={midY - 36} width={centerW + 8} height={78} rx={6} className={muted ? 'ct-node ct-node--weak' : 'ct-node'} />
              <text x={cx0 + 6} y={midY - 14} className="ct-parent">{name}</text>
              {b.g ? (
                <g aria-hidden="true">
                  <line x1={tx(Y0)} x2={tx(Y1)} y1={midY + 14} y2={midY + 14} className="ct-axis" />
                  {[2010, 2015, 2020, 2025].map((yr) => (
                    <g key={yr}><line x1={tx(yr)} x2={tx(yr)} y1={midY + 11} y2={midY + 17} className="ct-axis" />
                      <text x={tx(yr)} y={midY + 36} textAnchor="middle" className="ct-axis-label">{yr}</text></g>
                  ))}
                  {b.g.lawsuits.map((s, i) => s.filed && (
                    <line key={i} x1={tx(s.filed + 0.5)} x2={tx(s.filed + 0.5)} y1={midY + 3} y2={midY + 13} className="ct-tick-sued" />
                  ))}
                  {b.g.funded.map((f) => (
                    <rect key={f.deal_id} x={tx(f.year + 0.5) - 3} y={midY + 15} width={6} height={8} rx={1.5}
                          className={f.relation === 'minority' ? 'ct-tick-fund ct-tick-fund--minor' : 'ct-tick-fund'} />
                  ))}
                </g>
              ) : (
                <text x={cx0 + 6} y={midY + 6} className="ct-why">
                  {b.weak ? (b.weak.why || b.weak.class) : 'Franchise bottlers: no equity link'}
                </text>
              )}

              {/* right: funded borrowers */}
              {b.g?.funded.map((f, i) => {
                const rOff = (b.h - b.g!.funded.length * ROW_R) / 2
                const y = b.top + rOff + i * ROW_R + ROW_R / 2
                const minor = f.relation === 'minority'
                return (
                  <g key={f.deal_id} tabIndex={0} className="ct-item"
                     aria-label={`${f.company}, ${f.lender} ${f.year}, ${fmtUsd(f.usd_m)} (thesis ${f.measure}). ${name} ${REL_TEXT[f.relation]}.`}
                     onMouseMove={(e) => setTip({ ...at(e), kind: 'funded', item: f, parent: name })}
                     onFocus={() => setTip({ x: Math.min(rx0, W - 300), y: y + 18, kind: 'funded', item: f, parent: name })} onBlur={() => setTip(null)}>
                    <rect x={rx0 - 6} y={y - ROW_R / 2} width={rightW + 12} height={ROW_R} className="ct-hit" />
                    <path d={curve(cx1 + 4, midY, rx0 - 2, y)} className={`ct-path ct-path--own${minor ? ' ct-path--minor' : ''}`} pathLength={minor ? undefined : 1} />
                    <text x={rx0 + 4} y={y - 5} className="ct-label ct-label--r">
                      {f.company_display}
                      <tspan className="ct-years" dx={6}>{f.lender} {f.year}</tspan>
                    </text>
                    <rect x={rx0 + 4} y={y + 3} width={barW(f.usd_m)} height={7} rx={2} className={minor ? 'ct-bar ct-bar--minor' : 'ct-bar'} />
                    <text x={rx0 + 10 + barW(f.usd_m)} y={y + 10} className="ct-value num">
                      {fmtUsd(f.usd_m)}{minor ? ' · minority stake' : f.relation === 'joint' ? ' · joint control' : ''}
                    </text>
                  </g>
                )
              })}
              {!b.g && (
                <text x={rx0 + 4} y={midY + 4} className="ct-label ct-label--muted">
                  {b.weak?.target ? `→ ${b.weak.target}: no control of a funded borrower` : '→ no equity path to a funded borrower'}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {tip && <TipBox tip={tip} />}
    </div>
  )
}

/* ------------------------------------------------------------------ mobile cards */
function Cards({ data, showWeak }: { data: Courtroom; showWeak: boolean }) {
  return (
    <ol className="ct-cards">
      {data.groups.map((g) => (
        <li key={g.parent} className="ct-card">
          <div className="ct-card__side ct-card__side--sued">
            <span className="kicker">Went to court</span>
            <ul>{groupSuits(g.lawsuits).map((it) => <li key={it.key}>{it.name} <span className="ct-years">{it.years.join(', ')}</span></li>)}</ul>
          </div>
          <div className="ct-card__parent">{g.parent}</div>
          <div className="ct-card__side ct-card__side--fund">
            <span className="kicker">Received public development finance</span>
            <ul>{g.funded.map((f) => (
              <li key={f.deal_id} className={f.relation === 'minority' ? 'is-minor' : ''}>
                {f.company_display} <span className="ct-years">{f.lender} {f.year}</span>{' '}
                <span className="num">{fmtUsd(f.usd_m)}</span>{f.relation !== 'control' && <em> · {REL_TEXT[f.relation]}</em>}
              </li>))}
            </ul>
          </div>
        </li>
      ))}
      {showWeak && data.weaker.map((w) => (
        <li key={w.parent} className="ct-card is-weak">
          <div className="ct-card__parent">{w.parent}</div>
          <p>{w.lawsuits.length} lawsuit{w.lawsuits.length > 1 ? 's' : ''}. {w.why}. Not counted.</p>
        </li>
      ))}
    </ol>
  )
}

/* ------------------------------------------------------------------ table view */
function Table({ data, showWeak }: { data: Courtroom; showWeak: boolean }) {
  const rows = data.groups.flatMap((g) => g.lawsuits.map((s) => ({ s, parent: g.parent, cls: 'Counted: common control', funded: g.funded })))
  const weak = showWeak ? data.weaker.flatMap((w) => w.lawsuits.map((s) => ({ s, parent: w.parent, cls: `Not counted: ${data.classes[w.class] ?? w.class}`, funded: [] as Funded[] }))) : []
  return (
    <div className="ct-tablewrap" tabIndex={0} role="region" aria-label="Lawsuits and linked funded borrowers, table">
      <table className="ct-table">
        <caption className="sr-only">Lawsuits against food regulation by companies whose parent group is linked to a thesis Tier 1 borrower</caption>
        <thead><tr><th scope="col">Filed</th><th scope="col">Plaintiff</th><th scope="col">Country · law</th><th scope="col">Parent group</th>
          <th scope="col">Funded borrower (thesis deal)</th><th scope="col">Link</th><th scope="col">Evidence</th></tr></thead>
        <tbody>
          {[...rows, ...weak].map(({ s, parent, cls, funded }) => (
            <tr key={s.id}>
              <td className="num">{s.filed ?? 'n.d.'}</td>
              <td>{short(s.plaintiff)}<div className="ct-small num">{s.case}</div></td>
              <td>{s.country} · {LAW_SHORT[s.law] ?? s.law}</td>
              <td>{parent}</td>
              <td>{funded.length ? funded.map((f) => (
                <div key={f.deal_id}>{f.company_display} <span className="ct-small">({f.lender} {f.year}, {fmtUsd(f.usd_m)}{f.relation !== 'control' ? `, ${REL_TEXT[f.relation]}` : ''})</span></div>)) : '—'}</td>
              <td>{cls}</td>
              <td><span className={`badge badge--${(s.grade ?? 'b').toLowerCase()}`}>{s.grade}</span> {s.confidence}
                <Provenance grade={s.grade} confidence={s.confidence} source={s.source} date={s.filed} logId="S008" extra={{ Path: s.path }} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ------------------------------------------------------------------ view */
export function CourtroomView({ embedded = false }: { embedded?: boolean }) {
  const { data, error } = useData<Courtroom>('courtroom')
  const [mode, setMode] = useState<'diagram' | 'table'>('diagram')
  const [showWeak, setShowWeak] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1100)
  useLayoutEffect(() => {
    if (!wrap.current) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(wrap.current); return () => ro.disconnect()
  }, [data])

  if (error) return <p role="alert">Could not load the courtroom data ({error}).</p>
  if (!data) return <p aria-busy="true">Loading…</p>
  const h = data.headline
  const H = embedded ? 'h2' : 'h1'
  return (
    <section className="section courtroom" aria-labelledby="ct-title">
      <span className="kicker">From the bank to the courtroom</span>
      <H id="ct-title" className="ct-title">The companies that sued over food rules belong to groups in the development banks’ loan book</H>
      <p className="lede">
        Of the {h.named_company_rows} lawsuits against food regulation brought by a named company in the Lighthouse Reports litigation data,{' '}
        <strong className="num">{h.c1}</strong> came from companies whose parent group also controls, or jointly controls, a borrower in the thesis’s Tier 1 deals.
        Sayari’s corporate graph, the companies’ own filings and the lenders’ disclosures place them in the same group.
      </p>
      <div className="ct-stats" role="list">
        <div role="listitem"><b className="num ct-stat--sued">{h.c1}<small> of {h.named_company_rows}</small></b><span>lawsuits by named companies, filed by a group that controls a funded borrower</span></div>
        <div role="listitem"><b className="num">{h.groups}</b><span>parent groups: PepsiCo, The Coca-Cola Company, Sigma, Nestlé, Arca Continental</span></div>
        <div role="listitem"><b className="num">{h.grade_a}<small> of {h.c1}</small></b><span>links rest on a primary record (grade A); {h.high} are high-confidence matches</span><Provenance grade="A" confidence="high" source={{ label: 'research/m5_litigant_links_all.csv', url: null, type: 'primary' }} logId="S008" /></div>
      </div>

      <div className="controls">
        <div className="seg" role="group" aria-label="View">
          <button type="button" aria-pressed={mode === 'diagram'} onClick={() => setMode('diagram')}>Diagram</button>
          <button type="button" aria-pressed={mode === 'table'} onClick={() => setMode('table')}>Table</button>
        </div>
        <label className="check"><input type="checkbox" checked={showWeak} onChange={(e) => setShowWeak(e.target.checked)} />
          <span>Show links that are <em>not</em> counted (shared minority shareholder, joint venture, franchise label)</span></label>
      </div>

      <div ref={wrap} className="ct-stage">
        {mode === 'table' ? <Table data={data} showWeak={showWeak} />
          : width >= 820 ? <Diagram data={data} showWeak={showWeak} width={width} />
          : <Cards data={data} showWeak={showWeak} />}
      </div>

      <ul className="ct-legend" aria-label="Legend">
        <li><i className="lg-sued" /> Lawsuit filed (company owned by the parent group)</li>
        <li><i className="lg-own" /> Parent controls or jointly controls the borrower</li>
        <li><i className="lg-minor" /> Minority stake only</li>
        <li><i className="lg-bar" /> Thesis DFI commitment, US$m, 2024 prices</li>
        <li><i className="lg-tick" /> Timeline: <span className="ct-tick-key ct-tick-key--sued" /> lawsuit filed, <span className="ct-tick-key ct-tick-key--fund" /> funding signed</li>
      </ul>

      <div className="ct-notes">
        <p><b>Read carefully.</b> Sharing a parent group is not evidence that the funding paid for the litigation, or of wrongdoing by any lender.
          Timing runs both ways: all 13 PepsiCo lawsuits predate the IFC’s 2024 deal; Sigma’s and Arca’s suits followed their funding.</p>
        <p><b>What is not counted.</b> {h.unknown} Mexican lawsuit records name the plaintiff only as “Unknown” and could not be tested, so {h.c1} of {h.named_company_rows} is a lower bound on a partial base.
          Links through a shared minority shareholder, a joint venture or only the Coca-Cola franchise label are shown with the toggle above but never counted.
          The two PepsiCo and Sigma deals are the thesis’s supply-chain Tier 1 measure; IFC-48820 finances PepsiCo’s suppliers.</p>
        <p className="ct-small">Sources: Lighthouse Reports litigation data (via the thesis); Sayari; PepsiCo 10-K Exhibit 21; Nestlé, Sigma and Arca Continental filings; IFC, EBRD and IDB Invest project disclosures. Method: research log S008.</p>
      </div>
    </section>
  )
}
