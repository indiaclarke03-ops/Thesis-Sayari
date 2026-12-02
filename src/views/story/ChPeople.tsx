import { useRef, useState } from 'react'
import { useData } from '../../data/load'
import type { Deal, Source } from '../../data/types'
import { Provenance } from '../../components/Provenance'
import { Chapter, Hl, Prose, fmtM, src, useTip, ViewToggle } from './common'

interface Pep { name: string; group: string; group_slug: string; entity: string; office: string; office_dates: string; role_at_firm: string; role_dates: string
  which_first: string; grade: string; confidence: string; source: Source; retrieved: string | null }

/** Office and role spans, transcribed from people.json office_dates / role_dates (decimal years). Keyed by funded group. */
const SPANS: Record<string, { offices: { label: string; short: string; from: number; to: number }[]; role: { label: string; short: string; from: number | null }; entityMatch?: RegExp }> = {
  'coca-cola-system': { offices: [{ label: 'Caretaker Federal Minister for Finance, Economic Affairs and Planning, Jul–Oct 1993', short: 'Finance minister (caretaker) 1993', from: 1993.55, to: 1993.8 }],
    role: { label: 'Director, current (start date not in the record; firm registered 1996)', short: 'Director, current', from: null }, entityMatch: /PAKISTAN/i },
  podravka: { offices: [
    { label: 'Minister of Finance (and ex officio EBRD governor), Dec 2010 – Dec 2011', short: 'Finance minister', from: 2010.99, to: 2011.98 },
    { label: 'Deputy Prime Minister and Minister of Economy, Oct 2016 – May 2018', short: 'Deputy PM, economy', from: 2016.75, to: 2018.4 }],
    role: { label: 'President of the Management Board, 3 Feb 2021 – present', short: 'Head of board', from: 2021.09 } },
  'edita-food-industries': { offices: [
    { label: 'Minister of Tourism, 2011–12', short: 'Tourism', from: 2011, to: 2012.9 },
    { label: 'Minister of Trade and Industry, Jul 2013 – Sep 2015', short: 'Trade and industry', from: 2013.5, to: 2015.7 }],
    role: { label: 'Board member, at least 2018 – present', short: 'Board member', from: 2018 } },
}
const Y0 = 1990, Y1 = 2027
const x = (y: number) => `${((y - Y0) / (Y1 - Y0)) * 100}%`
const span = (a: number, b: number) => ({ left: x(a), width: `calc(${x(Math.max(b, a + 0.35))} - ${x(a)})` })

export function ChPeople() {
  const { data: people } = useData<Pep[]>('people')
  const { data: deals } = useData<Deal[]>('deals')
  const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const box = useRef<HTMLDivElement>(null)
  const { bind, layer } = useTip(box)
  const dealsFor = (p: Pep) => (deals ?? []).filter((d) => d.group_slug === p.group_slug && (!SPANS[p.group_slug]?.entityMatch || SPANS[p.group_slug].entityMatch!.test(d.company))).sort((a, b) => a.year - b.year)
  return (
    <Chapter n={5} kicker="Officials and firms" title={<><Hl c="var(--ch-state)">{people?.length ?? 3} former ministers</Hl> hold senior roles at funded firms. In each case the public office came first.</>}
      deeper={[{ to: '/case/edita', label: 'Edita case file' }, { to: '/case/podravka', label: 'Podravka case file' }, { to: '/firm/coca-cola-system', label: 'Coca-Cola system dossier' }]}>
      <Prose>
        <p>Company records and official biographies place a former finance minister at the head of Podravka, a former trade minister on Edita’s board through both IFC approvals,
          and a former caretaker finance minister on the board of Coca-Cola Beverages Pakistan. Sayari’s PEP data flagged none of the three; the links come from primary records.</p>
        <p>A PEP link is not evidence of wrongdoing. People are named here only because they held public office, and only with that office and its dates. Other officers are counted, not named.</p>
      </Prose>
      <figure className="st-fig" aria-labelledby="pep-cap">
        <div className="st-fighead">
          <h3 id="pep-cap" className="st-h3">Public office, firm role and the firm’s development-bank deals, 1990–2026</h3>
          <ViewToggle mode={mode} set={setMode} label="Revolving door" />
        </div>
        {!people ? <p aria-busy="true">Loading…</p> : mode === 'chart' ? (
          <div className="st-door" ref={box}>
            <div className="st-door__axis" aria-hidden="true">{[1990, 2000, 2010, 2020].map((y) => <span key={y} style={{ left: x(y) }} className="num">{y}</span>)}</div>
            {people.map((p) => {
              const s = SPANS[p.group_slug]; const ds = dealsFor(p)
              if (!s) return null
              return (
                <div key={p.group_slug} className="st-door__row">
                  <div className="st-door__who"><b>{p.name}</b><span>{p.entity}</span>
                    <Provenance grade={p.grade} confidence={p.confidence} source={p.source} date={p.retrieved} logId="S011 (M4)" extra={{ Office: p.office_dates, Role: p.role_dates }} /></div>
                  <div className="st-door__lane" role="img" aria-label={`${p.name}: ${s.offices.map((o) => o.label).join('; ')}. Firm role: ${s.role.label}. Deals: ${ds.map((d) => `${d.lender} ${d.year}`).join(', ')}.`}>
                    {[1990, 2000, 2010, 2020].map((y) => <i key={y} className="st-door__grid" style={{ left: x(y) }} aria-hidden="true" />)}
                    {s.offices.map((o) => <span key={o.label} className="st-span st-span--office" style={span(o.from, o.to)} {...bind(<><b>Public office</b><span>{o.label}</span></>)}><em className="st-door__lbl">{o.short}</em></span>)}
                    {s.role.from != null
                      ? <span className="st-span st-span--role" style={span(s.role.from, 2026.9)} {...bind(<><b>Role at the firm</b><span>{s.role.label}</span></>)}><em className="st-door__lbl st-door__lbl--below st-door__lbl--end">{s.role.short}</em></span>
                      : <span className="st-span st-span--role is-open" style={span(2024.4, 2026.9)} {...bind(<><b>Role at the firm</b><span>{s.role.label}</span></>)}><em className="st-door__lbl st-door__lbl--below st-door__lbl--end">{s.role.short}</em></span>}
                    {ds.map((d) => <span key={d.id} className="st-tick st-tick--deal" style={{ left: x(d.year + 0.5) }} {...bind(<><b className="num">{fmtM(d.t1)}</b><span>{d.lender} {d.year} · {d.id}</span><span className="st-tip__sub">thesis DFI commitment, 2024 prices</span></>)} />)}
                  </div>
                </div>
              )
            })}
            {layer}
          </div>
        ) : (
          <div className="tablewrap" tabIndex={0} role="region" aria-label="Revolving door, table">
            <table className="table">
              <thead><tr><th scope="col">Person</th><th scope="col">Public office (dates)</th><th scope="col">Firm and role (dates)</th><th scope="col">Firm’s thesis deals</th><th scope="col">Evidence</th></tr></thead>
              <tbody>{people.map((p) => (
                <tr key={p.group_slug}><td>{p.name}</td><td>{p.office}<div className="muted">{p.office_dates}</div></td><td>{p.entity}: {p.role_at_firm}<div className="muted">{p.role_dates}</div></td>
                  <td className="num">{dealsFor(p).map((d) => `${d.lender} ${d.year} (${d.t1.toFixed(1)})`).join('; ')}</td>
                  <td>{p.grade}, {p.confidence}<Provenance grade={p.grade} confidence={p.confidence} source={p.source} /></td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
        <ul className="st-legend" aria-label="Legend">
          <li><i className="st-key" style={{ background: 'var(--ch-state)' }} aria-hidden="true" />public office</li>
          <li><i className="st-key" style={{ background: 'var(--ownership)' }} aria-hidden="true" />role at the funded firm</li>
          <li><i className="st-key st-key--tick" aria-hidden="true" />development-bank deal with the firm (thesis)</li>
        </ul>
        <p className="st-cap">Podravka: appointment and offices grade A; EBRD-governor seat B. Edita: A. Pakistan: office dates A, directorship B.
          <Provenance grade="A" confidence="high" source={src('research/all_pep_links.csv')} logId="S011 (M4)" /></p>
      </figure>
    </Chapter>
  )
}
