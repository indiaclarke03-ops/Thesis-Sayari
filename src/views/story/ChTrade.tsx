import { useState } from 'react'
import { useData } from '../../data/load'
import type { Deal, Source } from '../../data/types'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, fmtInt, src, ViewToggle } from './common'

interface TradeRow { direction: 'upstream' | 'downstream'; result: 'record' | 'searched_none'; group: string; firm: string; counterparty: string | null; counterparty_country: string | null
  hs_code: string | null; product: string | null; shipments: number; supplier_flags: string | null; arrival_binding_upf_reg: string | null; coverage_note: string | null
  period_from: string | null; period_to: string | null; grade: string; confidence: string; source: Source }

const FAMILY: Record<string, string> = { '1511': 'Palm oil fractions', '1701': 'Cane and refined sugar', '0402': 'Milk powder' }
const COUNTRY: Record<string, string> = { MYS: 'Malaysia', IND: 'India', AUS: 'Australia', DNK: 'Denmark', POL: 'Poland' }
const FLAGS = [
  { key: 'eudr', label: 'EUDR palm oil', test: /eudr_shipment_palm_oil/ },
  { key: 'child', label: 'ILAB child labour', test: /ilab_child_labor/ },
  { key: 'forced', label: 'ILAB forced labour', test: /ilab_forced_labor/ },
]
const plantName = (f: string) => f.replace(/\s+Limited$/i, '')

// Fixed geometry so the HTML columns and the SVG connectors line up.
const IN_H = 140, IN_GAP = 12, HUB_HEAD = 46, PLANT_H = 62, DEST_H = 132, DEST_GAP = 52, CONN = 72

export function ChTrade() {
  const { data: trade } = useData<TradeRow[]>('trade')
  const { data: deals } = useData<Deal[]>('deals')
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  if (!trade || !deals) return <Chapter n={7} kicker="What travels with the money" title="…"><p aria-busy="true">Loading…</p></Chapter>
  const rows = trade.filter((r) => r.group === 'PRAN-RFL Group')
  const up = rows.filter((r) => r.direction === 'upstream' && r.result === 'record')
  const none = rows.filter((r) => r.direction === 'upstream' && r.result === 'searched_none')
  const down = rows.filter((r) => r.direction === 'downstream' && r.result === 'record')
  const fams = Object.entries(FAMILY).map(([hs, label]) => {
    const rs = up.filter((r) => r.hs_code === hs)
    return { hs, label, rs, n: rs.length, ships: rs.reduce((s, r) => s + r.shipments, 0), countries: [...new Set(rs.map((r) => r.counterparty_country!))],
      flags: FLAGS.map((f) => ({ ...f, n: rs.filter((r) => f.test.test(r.supplier_flags ?? '')).length })).filter((f) => f.n > 0) }
  })
  const top = up.filter((r) => r.hs_code === '1511').sort((a, b) => b.shipments - a.shipments).slice(0, 10)
  const plants = [...new Set(down.map((r) => r.firm))]
  const dests = [...new Set(down.map((r) => r.counterparty!))].map((c) => {
    const rs = down.filter((r) => r.counterparty === c)
    return { c, rs, ships: rs.reduce((s, r) => s + r.shipments, 0), country: rs[0].counterparty_country, binding: rs[0].arrival_binding_upf_reg }
  }).sort((a, b) => a.c.localeCompare(b.c))
  const pran = deals.filter((d) => d.group_slug === 'pran-rfl-group' || /PRAN/i.test(d.parent ?? ''))
  const maxS = Math.max(...down.map((r) => r.shipments))
  const sw = (n: number) => Math.max(1.5, (n / maxS) * 26)

  const H = fams.length * IN_H + (fams.length - 1) * IN_GAP
  const inY = (i: number) => i * (IN_H + IN_GAP) + IN_H / 2
  const plantY = (i: number) => HUB_HEAD + i * PLANT_H + PLANT_H / 2
  const destY = (i: number) => 20 + i * (DEST_H + DEST_GAP) + DEST_H / 2
  const curve = (y0: number, y1: number) => `M0,${y0} C${CONN / 2},${y0} ${CONN / 2},${y1} ${CONN},${y1}`
  const upMax = Math.max(...fams.map((f) => f.ships))
  const hubH = Math.max(H, HUB_HEAD + plants.length * PLANT_H + 10)

  return (
    <Chapter n={7} kicker="What travels with the money" title={<>Trade records show <Hl c="var(--risk)">all {top.length} of PRAN’s top palm-oil suppliers</Hl> flagged for EUDR and US child and forced labour goods lists.</>}
      deeper={[{ to: '/case/pran-rfl', label: 'PRAN-RFL case file' }, { to: '/firm/pran-rfl-group', label: 'PRAN-RFL dossier' }, { to: '/records', label: 'All trade records' }]}>
      <Prose>
        <p>IFC’s loans to PRAN-RFL in Bangladesh were framed around local food production; IFC’s 2024 loan finances imported vegetable fat and sugar. The suppliers are Malaysian refiners,
          flagged by Sayari for EUDR palm-oil risk and for the US Department of Labor’s child and forced labour goods list (ILAB).</p>
        <p>Downstream, trade records show 84–90% of export shipments from the four funded PRAN companies going to countries with a binding ultra-processed food measure in the thesis regulation data.
          <Provenance grade="B" confidence="high" source={src('research/all_downstream.csv (FINDINGS §10)', 'sayari')} logId="S010 (M7)" /></p>
      </Prose>
      <figure className="st-fig" aria-labelledby="flow-cap">
        <div className="st-fighead">
          <h3 id="flow-cap" className="st-h3">Inputs → funded companies → buyers, in shipment records</h3>
          <ViewToggle mode={mode} set={setMode} label="PRAN-RFL trade flow" />
        </div>
        {mode === 'chart' ? (
          <div className="st-flow" style={{ ['--h' as string]: `${hubH}px` }}>
            <div className="st-flow__col">
              <span className="st-flow__head">Inputs (imports, upstream)</span>
              {fams.map((f) => (
                <div key={f.hs} className="st-flow__in" style={{ height: IN_H, marginBottom: IN_GAP }}>
                  <b>{f.label}</b>
                  <span className="num">{f.n} suppliers · {f.countries.map((c) => COUNTRY[c] ?? c).join(', ')} · {fmtInt(f.ships)} shipment records</span>
                  <span className="st-badges">{f.flags.map((fl) => <span key={fl.key} className="st-badge-risk">{fl.label} <b className="num">{fl.n}/{f.n}</b></span>)}</span>
                </div>
              ))}
              <span className="st-flow__none">Searched, no record found: {none.map((r) => r.product).join(', ')}</span>
            </div>
            <svg className="st-flow__conn" width={CONN} height={hubH} aria-hidden="true">
              {fams.map((f, i) => <path key={f.hs} d={curve(inY(i) + 22, hubH / 2 - 30 + i * 30)} className="st-flow__link st-flow__link--up" strokeWidth={Math.max(1.5, (f.ships / upMax) * 6)} />)}
            </svg>
            <div className="st-flow__col">
              <span className="st-flow__head">Funded companies (IFC)</span>
              <div className="st-flow__hub" style={{ height: hubH - 22 }}>
                <span className="st-flow__hubnote">PRAN group: imports matched at group level, not split by plant</span>
                {plants.map((p) => (
                  <div key={p} className="st-flow__plant" style={{ height: PLANT_H }}>
                    <b>{plantName(p)}</b>
                    <span className="num">{fmtInt(down.filter((r) => r.firm === p).reduce((s, r) => s + r.shipments, 0))} export shipment records</span>
                  </div>
                ))}
              </div>
            </div>
            <svg className="st-flow__conn" width={CONN} height={hubH} aria-hidden="true">
              {down.map((r, i) => <path key={i} d={curve(plantY(plants.indexOf(r.firm)), destY(dests.findIndex((d) => d.c === r.counterparty)) + (plants.indexOf(r.firm) - 1.5) * 16)} className="st-flow__link" strokeWidth={sw(r.shipments)} />)}
            </svg>
            <div className="st-flow__col">
              <span className="st-flow__head">Buyers (exports, downstream)</span>
              {dests.map((d) => (
                <div key={d.c} className="st-flow__dest" style={{ height: DEST_H, marginTop: 20, marginBottom: DEST_GAP - 20 }}>
                  <b>{d.c.replace(/^\w+ \(/, '').replace(/\)$/, '')}</b>
                  <span className="num">{fmtInt(d.ships)} shipment records</span>
                  <span className="st-flow__reg">{d.binding === 'Y' ? <><i className="st-key st-key--bind" aria-hidden="true" />{COUNTRY[d.country ?? ''] ?? d.country}: binding UPF measure in the thesis data</> : 'Onward destinations not recorded in the public data'}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="tablewrap st-tall" tabIndex={0} role="region" aria-label="PRAN-RFL trade rows, table">
            <table className="table">
              <thead><tr><th scope="col">Direction</th><th scope="col">Funded side</th><th scope="col">Counterparty</th><th scope="col">Product</th><th scope="col">Shipment records</th><th scope="col">Supplier flags</th><th scope="col">Evidence</th></tr></thead>
              <tbody>{rows.map((r, i) => (
                <tr key={i}><td>{r.direction}{r.result === 'searched_none' ? ' (searched, none)' : ''}</td><td>{r.firm}</td><td>{r.counterparty ?? '—'} {r.counterparty_country ? `(${r.counterparty_country})` : ''}</td>
                  <td>{r.product}</td><td className="num">{fmtInt(r.shipments)}</td><td>{r.supplier_flags || '—'}</td>
                  <td>{r.grade}, {r.confidence}<Provenance grade={r.grade} confidence={r.confidence} source={r.source} date={r.period_to} extra={{ Coverage: r.coverage_note }} /></td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
        <ul className="st-legend" aria-label="Legend">
          <li><i className="st-key st-key--line" aria-hidden="true" />trade link; width ∝ shipment records (one scale)</li>
          <li><span className="st-badge-risk">Flag n/N</span> suppliers flagged by Sayari, of those found</li>
          <li><i className="st-key st-key--bind" aria-hidden="true" />destination with a binding UPF measure</li>
        </ul>
        <p className="st-cap st-coverage">A supplier flag describes that supplier’s wider trade, not the funded firm’s own labour practices. The buyer side shown here is the buyer facet only:
          an Indian affiliate and a UAE free-zone consolidator whose onward destinations are not recorded. Coverage: trade data from 2023 (Bangladesh Imports &amp; Exports, Jan 2023 onward, bills of lading); only some corridors are covered. Counts are shipment records, not volumes.
          Habiganj Agro counts are an upper bound (name collisions). Thesis: {pran.length} IFC Tier 1 deals to PRAN companies.
          <Provenance grade="B" confidence="high" source={src('research/all_upstream.csv; all_flags.csv', 'sayari')} logId="S010 (M6)" extra={{ Coverage: up[0]?.coverage_note }} /></p>
      </figure>
    </Chapter>
  )
}
