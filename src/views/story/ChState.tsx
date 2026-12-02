import { useRef, useState } from 'react'
import { useData } from '../../data/load'
import type { Deal, Source } from '../../data/types'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, fmtM, src, useTip, ViewToggle } from './common'

interface StateLink { public_body: string; body_country: string; body_type: string; lender_as_shareholder: boolean; target: string; group: string
  pct: number | null; pct_text: string | null; as_of: string | null; grade: string; confidence: string; source: Source }
interface ChRec { group: string; recipient: string; public_body: string; amount: number | null; currency: string | null; amount_type: string; date: string; grade: string; confidence: string; source: Source }

type Kind = 'owner' | 'state' | 'fund'
const KIND: Record<Kind, { label: string; color: string }> = {
  owner: { label: 'Development lender as shareholder', color: 'var(--ch-owner)' },
  state: { label: 'State or state-owned body', color: 'var(--ch-state)' },
  fund: { label: 'Sovereign or public pension fund', color: 'var(--ch-fund)' },
}
const kindOf = (s: StateLink): Kind =>
  s.lender_as_shareholder || /^(IFC|International Finance Corporation|EBRD)\b/.test(s.public_body) ? 'owner'
    : s.body_type === 'sovereign_fund' || s.body_type === 'public_pension' ? 'fund' : 'state'
const firstPct = (s: StateLink) => s.pct ?? (s.pct_text && /^\d/.test(s.pct_text) ? parseFloat(s.pct_text) : null)
const shortBody = (b: string) => b.replace(/\s*\((?!PIF|SALIC|BIESS)[^)]*\)/g, '').replace(/,.*$/, '').trim()

function Holders({ links }: { links: StateLink[] }) {
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const [all, setAll] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const byGroup = new Map<string, StateLink[]>()
  const ownerGroups = new Set(links.filter((l) => kindOf(l) === 'owner').map((l) => l.group))
  for (const l of links) if (all || kindOf(l) === 'owner') byGroup.set(l.group, [...(byGroup.get(l.group) ?? []), l])
  const groups = [...byGroup.entries()].sort((a, b) => Number(ownerGroups.has(b[0])) - Number(ownerGroups.has(a[0])) || b[1].length - a[1].length || a[0].localeCompare(b[0]))
  return (
    <figure className="st-fig" aria-labelledby="state-cap">
      <div className="st-fighead">
        <h3 id="state-cap" className="st-h3">{all ? 'Every public holder of a funded firm found, with the share each held' : 'Groups where a development lender held equity, with the share it held'}</h3>
        <div className="st-ctrls">
          <label className="check"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /><span>Show all public holders</span></label>
          <ViewToggle mode={mode} set={setMode} label="Public holders" />
        </div>
      </div>
      {mode === 'chart' ? (
        <div className="st-holders" ref={box}>
          {groups.map(([g, ls]) => (
            <div key={g} className="st-holders__group">
              <span className="st-holders__firm">{g}</span>
              {ls.map((l, i) => {
                const p = firstPct(l); const k = kindOf(l)
                return (
                  <div key={i} className="st-hrow" aria-label={`${shortBody(l.public_body)} in ${l.target}: ${l.pct_text || 'share not disclosed'}, ${l.as_of ?? 'date not given'}`}
                    {...bind(<><b className="num">{l.pct_text || 'share not disclosed'}</b><span>{l.public_body}</span><span>→ {l.target}</span>
                      <span className="st-tip__sub">{l.as_of ?? 'date not given'} · grade {l.grade}, {l.confidence}</span></>)}>
                    <span className="st-hrow__body"><i style={{ background: KIND[k].color }} aria-hidden="true" />{shortBody(l.public_body)}</span>
                    <span className="st-hrow__track">
                      {p != null ? <i style={{ width: `${(p / 30) * 100}%`, background: KIND[k].color }} /> : <i className="is-nd" style={{ borderColor: KIND[k].color }} />}
                    </span>
                    <span className="st-hrow__val num">{p != null ? `${p}%` : 'n/d'}<Provenance grade={l.grade} confidence={l.confidence} source={l.source} date={l.as_of} logId="S009 (M3)" /></span>
                  </div>
                )
              })}
            </div>
          ))}
          {layer}
        </div>
      ) : (
        <div className="tablewrap st-tall" tabIndex={0} role="region" aria-label="Public holders, table">
          <table className="table">
            <thead><tr><th scope="col">Public body</th><th scope="col">Type</th><th scope="col">Firm</th><th scope="col">Share</th><th scope="col">As of</th><th scope="col">Evidence</th></tr></thead>
            <tbody>{links.map((l, i) => (
              <tr key={i}><td>{l.public_body}</td><td>{KIND[kindOf(l)].label}</td><td>{l.target}</td><td className="num">{l.pct_text || 'not disclosed'}</td><td>{l.as_of}</td>
                <td>{l.grade}, {l.confidence}<Provenance grade={l.grade} confidence={l.confidence} source={l.source} date={l.as_of} /></td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <ul className="st-legend" aria-label="Legend">
        {(Object.keys(KIND) as Kind[]).map((k) => <li key={k}><i className="st-key" style={{ background: KIND[k].color }} aria-hidden="true" />{KIND[k].label}</li>)}
        <li><i className="st-key st-key--nd" aria-hidden="true" />share not disclosed (n/d)</li>
      </ul>
      <p className="st-cap">Ownership % only, at the date shown; where a stake changed, the first value is drawn and the full sequence is in the tooltip and table. Bars run on one scale from 0 to 30%, with gridlines every 10 points. The chart shows every lender-held stake in the state-link records; the “at least 8” is the research count, which leaves out IFC–Dodla Dairy (grade B). State ownership is described, not judged.</p>
    </figure>
  )
}

/* ---------------------------------------------------------------- two hands */
const Y0 = 2010, Y1 = 2026
const tx = (y: number) => `${((y - Y0) / (Y1 - Y0)) * 100}%`
interface Hand { key: string; title: string; state: string; stateSide: { text: string; from: number; to: number; rec?: { grade: string; confidence: string; source: Source; date?: string | null } }[]; lender: string; group: string; deals: Deal[]; note: string }

function TwoHands({ hands }: { hands: Hand[] }) {
  return (
    <div className="st-hands">
      <h3 className="st-h3">Two hands of the same state</h3>
      <ul className="st-legend" aria-label="Legend">
        <li><i className="st-key" style={{ background: 'var(--ch-state)' }} aria-hidden="true" />the state as owner or lender (its own unit)</li>
        <li><i className="st-key st-key--tick" aria-hidden="true" />thesis development-bank deal (US$m, 2024 prices)</li>
      </ul>
      <div className="st-hands__grid">
        {hands.map((h) => (
          <article key={h.key} className="card st-hand">
            <h4>{h.title}</h4>
            <div className="st-hand__side">
              <span className="st-hand__who">{h.state}</span>
              <ul>{h.stateSide.map((s, i) => <li key={i}>{s.text}{s.rec && <Provenance grade={s.rec.grade} confidence={s.rec.confidence} source={s.rec.source} date={s.rec.date} logId="S009 (M3)" />}</li>)}</ul>
            </div>
            <div className="st-hand__side st-hand__side--fund">
              <span className="st-hand__who">{h.lender}</span>
              <ul>{h.deals.map((d) => <li key={d.id} className="num">{d.lender} {d.year}: {fmtM(d.t1)}<Provenance grade="A" confidence="high" source={{ label: `${d.lender} disclosure ${d.project_id}`, url: d.source_url, type: 'primary' }} date={d.year} extra={{ Deal: d.id }} /></li>)}</ul>
            </div>
            <div className="st-hand__time" role="img" aria-label={`Timeline ${Y0}–${Y1}: state side ${h.stateSide.map((s) => `${s.from}–${s.to}`).join(', ')}; thesis deals ${h.deals.map((d) => d.year).join(', ')}`}>
              {h.stateSide.map((s, i) => <span key={i} className="st-span st-span--state" style={{ left: tx(s.from), width: `calc(${tx(Math.max(s.to, s.from + 0.3))} - ${tx(s.from)})` }} />)}
              {h.deals.map((d) => <span key={d.id} className="st-tick" style={{ left: tx(d.year + 0.5) }} />)}
              <span className="st-axis-l num">{Y0}</span><span className="st-axis-r num">{Y1}</span>
            </div>
            <p className="st-cap">{h.note}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export function ChState() {
  const { data: state } = useData<StateLink[]>('state')
  const { data: deals } = useData<Deal[]>('deals')
  const { data: ch } = useData<{ records: ChRec[] }>('channels')
  const { data: meta } = useData<any>('meta')
  let hands: Hand[] = []
  if (state && deals && ch) {
    const st = (g: string, rx: RegExp) => state.find((s) => s.group === g && rx.test(s.public_body))
    const rec = (s?: StateLink | ChRec) => s ? { grade: s.grade, confidence: s.confidence, source: s.source, date: 'as_of' in s ? s.as_of : (s as ChRec).date } : undefined
    const dg = (slug: string, f: (d: Deal) => boolean = () => true) => deals.filter((d) => d.group_slug === slug && f(d)).sort((a, b) => a.year - b.year)
    const dbk = ch.records.filter((r) => r.group === 'RG Brands' && /Development Bank of Kazakhstan/.test(r.public_body) && r.currency === 'KZT')
    const biess = ch.records.find((r) => /BIESS/.test(r.public_body) && r.amount_type === 'holding_market_value')
    hands = [
      { key: 'hrv', title: 'Croatia and Podravka', state: 'Republic of Croatia, shareholder', group: 'podravka', lender: 'EBRD (Croatia is a shareholder)',
        stateSide: [
          { text: '27.3% (DUUDI, HZMO and the Kapitalni fond), July 2015', from: 2015.5, to: 2015.8, rec: rec(st('Podravka', /DUUDI/)) },
          { text: '25.5% (Republic of Croatia via CERP), 2023–24', from: 2023, to: 2025, rec: rec(st('Podravka', /Republic of Croatia/)) }],
        deals: dg('podravka'), note: 'The state shareholding was recorded after the 2013–14 loans; earlier holdings were not established in the sources searched.' },
      { key: 'sau', title: 'Saudi Arabia and Almarai', state: 'Public Investment Fund, then SALIC', group: 'almarai', lender: 'IFC and EBRD',
        stateSide: [
          { text: 'PIF 16.32%, from 2017 (date from secondary reporting) to March 2021', from: 2017.8, to: 2021.2, rec: rec(st('Almarai', /^Public Investment Fund/)) },
          { text: 'SALIC, wholly owned by PIF, 16.3%, March 2021 to end-2024', from: 2021.2, to: 2025, rec: rec(st('Almarai', /SALIC/)) }],
        deals: dg('almarai'), note: 'IFC’s 2017 loan financed Almarai’s share of its Egyptian joint venture with PepsiCo.' },
      { key: 'kaz', title: 'Kazakhstan and RG Brands', state: 'Development Bank of Kazakhstan (Baiterek), lender', group: 'rg-brands', lender: 'IFC and EBRD',
        stateSide: dbk.map((r) => ({ text: `KZT ${((r.amount ?? 0) / 1e9).toFixed(1)}bn loan commitment, ${r.date}`, from: /2024/.test(r.date) && !/2015/.test(r.date) ? 2024 : 2015, to: /2024/.test(r.date) && !/2015/.test(r.date) ? 2024.6 : 2019.9, rec: rec(r) })),
        deals: dg('rg-brands'), note: 'Same operating company, TOO RG Brands Kazakhstan. The 2015–19 loan was partly from National Fund resources.' },
      { key: 'ecu', title: 'Ecuador and Tonicorp', state: 'BIESS, Ecuador’s social-security bank, shareholder', group: 'coca-cola-system', lender: 'IFC',
        stateSide: biess ? [{ text: `Shares in Holding Tonicorp worth US$${biess.amount?.toFixed(2)}m (market value, end-2025)`, from: 2025, to: 2025.9, rec: rec(biess) }] : [],
        deals: dg('coca-cola-system', (d) => /Tonicorp/i.test(d.company)), note: 'The BIESS percentage, and when it was acquired relative to the IFC deals, are not established.' },
    ]
  }
  return (
    <Chapter n={4} kicker="The state inside the industry" title={<>In at least <Hl c="var(--ch-owner)">{meta?.counts.lender_as_shareholder_groups ?? 8} funded groups</Hl>, the development bank that lent was also a shareholder.</>}
      deeper={[{ to: '/matrix', label: 'Firm × channel matrix' }, { to: '/case/podravka', label: 'Podravka case file' }, { to: '/case/atlantic-grupa', label: 'Atlantic Grupa case file' }]}>
      <Prose>
        <p>EBRD took 8.53% of Atlantic Grupa in 2010 alongside mezzanine debt, while Germany’s
          state development bank DEG held 8.49%. IFC held preferred shares and equity in PNS de Colombia, and 4.56% of Parag Milk Foods in 2026. Holding equity is standard DFI practice; it is stated as a fact.</p>
        <p>States that are shareholders of the lenders also appear as owners of the borrowers.</p>
      </Prose>
      {state ? <Holders links={state} /> : <p aria-busy="true">Loading…</p>}
      {hands.length > 0 && <TwoHands hands={hands} />}
      <p className="st-cap">Each hand keeps its own unit: an ownership %, a market value, a KZT loan commitment, a US$ thesis commitment. They are never added.
        <Provenance grade="A" confidence="high" source={src('research/all_state_links.csv; phase2/{almarai,rg-brands}')} logId="S009 (M3)" extra={{ Note: 'Podravka 2015 and the PIF 2017 date: B' }} /></p>
    </Chapter>
  )
}
