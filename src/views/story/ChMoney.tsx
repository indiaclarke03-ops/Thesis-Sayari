import { useEffect, useMemo, useRef, useState } from 'react'
import { useData } from '../../data/load'
import type { Deal, OwnershipEdge } from '../../data/types'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, fmtM, src, useInView, useReducedMotion, useTip, ViewToggle } from './common'

const JUR: Record<string, string> = {
  NLD: 'Netherlands', LUX: 'Luxembourg', JEY: 'Jersey', ARE: 'UAE free zone (DIFC)', CYP: 'Cyprus', MLT: 'Malta', CYM: 'Cayman Islands',
  SGP: 'Singapore', GGY: 'Guernsey', VGB: 'British Virgin Islands', CHE: 'Switzerland',
}

/* ---------------------------------------------------------------- the borrower dissolves into its owners */
function Dissolve({ edges, deals }: { edges: OwnershipEdge[]; deals: Deal[] }) {
  const reduced = useReducedMotion()
  const [ref, seen] = useInView<HTMLDivElement>(0.35)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0)
  const final = 4
  useEffect(() => {
    if (reduced) { setStep(final); return }
    if (!seen) return
    setStep(0)
    const ids = [1, 2, 3, 4].map((s) => window.setTimeout(() => setStep(s), 300 + s * 600))
    return () => ids.forEach(clearTimeout)
  }, [seen, reduced, run])

  const pick = (child: RegExp, parent: RegExp) => edges.find((e) => child.test(e.child) && parent.test(e.parent))
  const toCCI = pick(/Pakistan/, /İçecek|Icecek/)
  const efes = pick(/İçecek|Icecek/, /Anadolu Efes/)
  const efpa = pick(/İçecek|Icecek/, /Efes Pazarlama/)
  const tccec = pick(/İçecek|Icecek/, /Coca-Cola Export/)
  const ag = pick(/Anadolu Efes/, /AG Anadolu/)
  const tccc = pick(/Coca-Cola Export/, /The Coca-Cola Company/)
  const pk = deals.filter((d) => /PAKISTAN/i.test(d.company)).sort((a, b) => a.year - b.year)
  const pkSum = pk.reduce((s, d) => s + d.t1, 0)
  const pct = (e?: OwnershipEdge) => (e?.pct != null ? `${e.pct.toFixed(2)}%` : 'share n/a')
  const P = (e?: OwnershipEdge) => e ? <Provenance grade={e.grade} confidence={e.confidence} source={e.source} date={e.as_of} logId="S007 (M1)" /> : null
  const lv = (n: number) => `st-own__lvl${step >= n ? ' is-on' : ''}`

  return (
    <figure className="st-fig st-dissolve" ref={ref} aria-labelledby="dissolve-cap">
      <div className={`st-borrower${step >= 1 ? ' is-dissolved' : ''}`}>
        <span className="st-borrower__label">Thesis label</span>
        <b>Coca-Cola system</b>
        <span className="st-borrower__sub">Borrower: Coca-Cola Beverages Pakistan Ltd · IFC {pk.map((d) => d.year).join(', ')}</span>
        <span className="st-money num"><i aria-hidden="true" style={{ width: `${Math.min(100, (pkSum / 250) * 100)}%` }} />{fmtM(pkSum)} thesis DFI commitments
          <Provenance grade="A" confidence="high" source={src('Thesis deals.json (IFC SII disclosures)')} extra={{ Deals: pk.map((d) => d.id).join(', '), Unit: 'US$m, 2024 prices' }} /></span>
      </div>
      <ol className="st-own" aria-label="Ownership chain of Coca-Cola Beverages Pakistan Ltd">
        <li className={lv(1)}>
          <div className="st-own__node"><b>Coca-Cola Beverages Pakistan Ltd</b><small>the borrower (Pakistan)</small></div>
          <ol>
            <li className={lv(2)}>
              <span className="st-own__edge num">{pct(toCCI)} {P(toCCI)}<small>through CCI International Holland B.V.</small></span>
              <div className="st-own__node"><b>Coca-Cola İçecek A.Ş. (CCI)</b><small>listed bottler, Türkiye</small></div>
              <ol>
                <li className={lv(3)}>
                  <span className="st-own__edge num">{pct(efes)} {P(efes)}</span>
                  <div className="st-own__node"><b>Anadolu Efes</b><small>Türkiye</small></div>
                  <ol>
                    <li className={`${lv(4)} is-control`}>
                      <span className="st-own__edge num">{pct(ag)} {P(ag)}</span>
                      <div className="st-own__node st-own__node--control"><b>AG Anadolu Grubu Holding A.Ş.</b><small>controlling owner of CCI (with Efpa, below)</small></div>
                    </li>
                  </ol>
                </li>
                <li className={lv(3)}>
                  <span className="st-own__edge num">{pct(efpa)} {P(efpa)}</span>
                  <div className="st-own__node"><b>Efes Pazarlama (Efpa)</b><small>Türkiye</small></div>
                </li>
                <li className={`${lv(3)} is-minor`}>
                  <span className="st-own__edge num">{pct(tccec)} {P(tccec)}</span>
                  <div className="st-own__node"><b>The Coca-Cola Export Corporation</b><small>minority holder; part of The Coca-Cola Company {P(tccc)}</small></div>
                </li>
              </ol>
            </li>
          </ol>
        </li>
      </ol>
      <figcaption id="dissolve-cap" className="st-cap">
        Ownership as filed with Türkiye’s public disclosure platform (KAP) and in AG Anadolu’s 9M 2025 report. Solid lines: ownership; the controlling owner is outlined.
        {!reduced && <button type="button" className="btn st-replay" onClick={() => setRun((r) => r + 1)}>Replay</button>}
      </figcaption>
    </figure>
  )
}

/* ---------------------------------------------------------------- before / after: the label vs the controlling owner */
interface OwnerRow { key: string; label: string; note: string; usd: number; deals: Deal[] }
function ownerOf(d: Deal): [string, string, string] {
  const p = d.retrace?.controlling_parent ?? ''
  if (!d.retrace) return ['pre', 'Tonicorp before its 2014 sale', 'Ecuadorian owners at the time of the 2012 loan']
  if (/^AG Anadolu|CCI/.test(p)) return ['ag', 'AG Anadolu Grubu Holding', 'Türkiye, through Coca-Cola İçecek; TCCC a minority holder']
  if (/MCS/.test(p)) return ['mcs', 'MCS Holding', 'Mongolian group; no Coca-Cola equity']
  if (/Cobega|HBC/.test(p)) return ['hbc', 'Coca-Cola HBC and Cobega', 'TCCC a minority holder']
  if (/Arca/.test(p)) return ['arca', 'Arca Continental and TCCC', 'joint control of Tonicorp since April 2014']
  return ['other', p, '']
}

function BeforeAfter({ deals, total }: { deals: Deal[]; total: number }) {
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const rows = useMemo(() => {
    const m = new Map<string, OwnerRow>()
    for (const d of deals) {
      const [key, label, note] = ownerOf(d)
      const r = m.get(key) ?? { key, label, note, usd: 0, deals: [] }
      r.usd += d.t1; r.deals.push(d); m.set(key, r)
    }
    return [...m.values()].sort((a, b) => b.usd - a.usd)
  }, [deals])
  const max = total
  const w = (v: number) => `calc((100% - 7rem) * ${(v / max).toFixed(4)})`
  return (
    <figure className="st-fig" aria-labelledby="ba-cap">
      <div className="st-fighead">
        <h3 id="ba-cap" className="st-h3">The same US$1,027.7m, by label and by controlling owner</h3>
        <ViewToggle mode={mode} set={setMode} label="Coca-Cola system by owner" />
      </div>
      {mode === 'chart' ? (
        <div className="st-bars" ref={box}>
          <div className="st-bars__group">
            <span className="st-bars__title">Thesis label</span>
            <div className="st-bar" {...bind(<><b className="num">{fmtM(total)}</b><span>Coca-Cola system · {deals.length} Tier 1 deals</span></>)}>
              <span className="st-bar__name">Coca-Cola system</span>
              <span className="st-bar__track"><i style={{ width: 'calc(100% - 7rem)' }} /><span className="st-bar__val num">{fmtM(total)}</span></span>
            </div>
          </div>
          <div className="st-bars__group">
            <span className="st-bars__title">Controlling owner, re-traced</span>
            {rows.map((r) => (
              <div key={r.key} className="st-bar" {...bind(<><b className="num">{fmtM(r.usd)}</b><span>{r.label}: {r.deals.length} deal{r.deals.length > 1 ? 's' : ''}</span>
                <span className="st-tip__sub">{r.deals.map((d) => `${d.lender} ${d.year}`).join(' · ')}</span></>)}>
                <span className="st-bar__name">{r.label}<small>{r.note}</small></span>
                <span className="st-bar__track"><i style={{ width: w(r.usd) }} /><span className="st-bar__val num">{fmtM(r.usd)}</span></span>
              </div>
            ))}
          </div>
          {layer}
        </div>
      ) : (
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Coca-Cola system deals by controlling owner, table">
          <table className="table">
            <thead><tr><th scope="col">Controlling owner</th><th scope="col">Deal</th><th scope="col">Borrower</th><th scope="col">US$m (thesis)</th><th scope="col">Evidence</th></tr></thead>
            <tbody>{rows.flatMap((r) => r.deals.map((d) => (
              <tr key={d.id}><td>{r.label}</td><td className="num">{d.id} ({d.year})</td><td>{d.company}</td><td className="num">{d.t1.toFixed(1)}</td>
                <td>{d.retrace ? <>{d.retrace.grade}, {d.retrace.confidence}<Provenance grade={d.retrace.grade} confidence={d.retrace.confidence} source={d.retrace.source} extra={{ Owner: d.retrace.controlling_parent }} /></> : 'thesis; Arca release (A)'}</td></tr>
            )))}</tbody>
          </table>
        </div>
      )}
      <p className="st-cap">Thesis DFI commitments, US$m in 2024 prices (one unit throughout). Bars share one scale.
        <Provenance grade="A" confidence="high" source={src('research/phase2/coca-cola-system/upgrades.csv; FINDINGS §3')} logId="S007 (M1)" /></p>
    </figure>
  )
}

/* ---------------------------------------------------------------- offshore-layer strip */
function Offshore({ deals, retraced, offshore }: { deals: Deal[]; retraced: number; offshore: number }) {
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const rt = deals.filter((d) => d.retrace).sort((a, b) => Number(b.retrace!.offshore_layer) - Number(a.retrace!.offshore_layer) || (a.parent ?? '').localeCompare(b.parent ?? ''))
  const off = rt.filter((d) => d.retrace!.offshore_layer)
  const jur = new Map<string, number>()
  for (const d of off) for (const j of d.retrace!.offshore_jurisdictions) jur.set(j, (jur.get(j) ?? 0) + 1)
  const byGroup = new Map<string, number>()
  for (const d of off) byGroup.set(d.parent ?? '?', (byGroup.get(d.parent ?? '?') ?? 0) + 1)
  const groups = [...byGroup.entries()].sort((a, b) => b[1] - a[1])
  return (
    <figure className="st-fig" aria-labelledby="off-cap">
      <div className="st-fighead">
        <h3 id="off-cap" className="st-h3"><span className="num">{offshore}</span> of <span className="num">{retraced}</span> re-traced deals pass through a listed holding jurisdiction</h3>
        <ViewToggle mode={mode} set={setMode} label="Offshore layer" />
      </div>
      {mode === 'chart' ? (
        <div className="st-strip" ref={box} role="img" aria-label={`${offshore} of ${retraced} re-traced Tier 1 deals have at least one holding company in a listed jurisdiction in the current ownership chain.`}>
          <div className="st-strip__cells">
            {rt.map((d) => (
              <span key={d.id} className={`st-cell${d.retrace!.offshore_layer ? ' is-off' : ''}`} aria-hidden="true"
                {...bind(<><b>{d.parent}</b><span className="num">{d.id} · {d.year}</span>
                  <span>{d.retrace!.offshore_layer ? `Holding layer: ${d.retrace!.offshore_jurisdictions.map((j) => JUR[j] ?? j).join(', ')}` : 'No listed holding jurisdiction in the chain'}</span>
                  <span className="st-tip__sub">Grade {d.retrace!.grade}, {d.retrace!.confidence} confidence</span></>)} tabIndex={-1} />
            ))}
          </div>
          <ul className="st-legend" aria-label="Legend">
            <li><span className="st-cell is-off" aria-hidden="true" /> deal with a holding layer in a listed jurisdiction</li>
            <li><span className="st-cell" aria-hidden="true" /> domestic chain, no listed layer</li>
          </ul>
          <div className="st-chips" aria-label="Jurisdictions (a deal can pass through more than one)">
            {[...jur.entries()].sort((a, b) => b[1] - a[1]).map(([j, n]) => <span key={j} className="chip"><b className="num">{n}</b> {JUR[j] ?? j}</span>)}
          </div>
          <p className="st-cap">Mostly a few groups: {groups.slice(0, 5).map(([g, n]) => `${g} (${n})`).join(', ')}.</p>
          {layer}
        </div>
      ) : (
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Deals with an offshore holding layer, table">
          <table className="table">
            <thead><tr><th scope="col">Deal</th><th scope="col">Group</th><th scope="col">Jurisdictions</th><th scope="col">Evidence</th></tr></thead>
            <tbody>{off.map((d) => (
              <tr key={d.id}><td className="num">{d.id} ({d.year})</td><td>{d.parent}</td><td>{d.retrace!.offshore_jurisdictions.map((j) => JUR[j] ?? j).join(', ')}</td>
                <td>{d.retrace!.grade}, {d.retrace!.confidence}<Provenance grade={d.retrace!.grade} confidence={d.retrace!.confidence} source={d.retrace!.source} extra={{ Owner: d.retrace!.controlling_parent }} /></td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <p className="st-cap">
        Listed jurisdictions: Netherlands, Luxembourg, Cyprus, Malta, Switzerland, Jersey, Guernsey, BVI, Cayman, Singapore and UAE free zones. Deals re-traced at high or medium confidence only.
        Three deals listed only because the parent is headquartered in Switzerland (Nestlé ×2, CCHBC) are not counted. Described, not judged.
        <Provenance grade="B" confidence="medium" source={src('research/all_disclosure_retrace.csv; all_ownership_paths.csv')} logId="S007 (M1)" extra={{ Note: 'A for Ülker, Müller and Cris-Tim; B for the rest' }} />
      </p>
    </figure>
  )
}

export function ChMoney() {
  const { data: deals } = useData<Deal[]>('deals')
  const { data: own } = useData<OwnershipEdge[]>('ownership')
  const { data: meta } = useData<any>('meta')
  const cc = deals?.filter((d) => d.group_slug === 'coca-cola-system') ?? []
  const edges = own?.filter((e) => e.deal_id === 'IFC-37922') ?? []
  return (
    <Chapter n={2} kicker="Who really gets the money" title={<>Of the US$1,027.7m the thesis books to the “Coca-Cola system”, <Hl c="var(--ch-thesis)">US$642.3m</Hl> went to bottlers controlled by a Turkish conglomerate.</>}
      deeper={[{ to: '/firm/coca-cola-system', label: 'Coca-Cola system dossier' }, { to: '/case/coca-cola-system', label: 'Case file' }, { to: '/network', label: 'Ownership network' }]}>
      <Prose>
        <p>Follow one borrower. Coca-Cola Beverages Pakistan, an IFC borrower three times, is 99.34% owned by Coca-Cola İçecek, whose controlling owner is AG Anadolu Grubu Holding.
          The Coca-Cola Company holds a 20.09% minority. “Coca-Cola system” remains a valid franchise label; the equity view sits beside it, not in place of it.</p>
      </Prose>
      {deals && own ? <Dissolve edges={edges} deals={cc} /> : <p aria-busy="true">Loading…</p>}
      {deals && <BeforeAfter deals={cc} total={meta?.anchors.coca_cola_system ?? 1027.7} />}
      {deals && meta && <Offshore deals={deals} retraced={meta.counts.deals_retraced_public} offshore={meta.counts.deals_offshore_layer} />}
    </Chapter>
  )
}
