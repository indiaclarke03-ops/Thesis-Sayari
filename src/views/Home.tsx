import { Link } from 'react-router-dom'
import { useData } from '../data/load'
import { CourtroomView } from './Courtroom'

/** Channel doors around the thesis line. Colours are the fixed channel tokens. */
const DOORS = [
  { label: 'Development banks (the thesis)', note: 'IFC · EBRD · EIB · IDB Invest', color: 'var(--ch-thesis)', to: null },
  { label: 'The courtroom', note: 'Lawsuits against food regulation', color: 'var(--ch-sued)', to: '/courtroom' },
  { label: 'State owners', note: 'Governments and state bodies as shareholders', color: 'var(--ch-state)', to: null },
  { label: 'Sovereign and pension funds', note: 'Public funds holding the same groups', color: 'var(--ch-fund)', to: null },
  { label: 'Other public lenders', note: 'National banks and other DFIs', color: 'var(--ch-dfi)', to: null },
  { label: 'Subsidies and contracts', note: 'Grants, tax incentives, procurement', color: 'var(--ch-subsidy)', to: null },
]

const CHAPTERS = [
  ['Who really gets the money', 'Borrowers dissolve into their ownership chains (M1).'],
  ['The industry atlas', 'Corporate trees by country, and a brand-to-owner lookup (M2).'],
  ['The state inside the industry', 'Public bodies that own funded firms, including the “two hands” cases (M3).'],
  ['Officials and firms', 'Former office-holders on funded boards, with offices and dates (M4).'],
  ['From the bank to the courtroom', 'Finished in this phase: below.'],
  ['What travels with the money', 'Inputs, funded plants and export markets, with risk flags (M6, M7).'],
  ['Integrity', 'Flags, definitions and the lenders’ own debarment lists (M8).'],
  ['Case files', 'Six dossiers chosen by stated rules (M11).'],
  ['What Sayari can and can’t see', 'Registry coverage by country (M0).'],
]

export function Home() {
  const { data: meta } = useData<any>('meta')
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__inner">
          <span className="eyebrow">An investigation building on the thesis <em>Public Money, Corporate Power, and the Ultra-Processed Food Transition</em></span>
          <h1 id="hero-title">The development banks were only one door.</h1>
          <p>
            Four development banks committed at least US$6.43bn to ultra-processed food manufacturers between 2010 and 2025. Corporate registries,
            trade records and public filings show the same groups reached by other public hands: in court against food rules, owned by states,
            held by sovereign funds, subsidised and contracted.
          </p>
          <div className="copper-line num"><i aria-hidden="true" /> {meta?.anchors.core_t1_label ?? 'at least US$6.43bn'}, {meta?.anchors.t1_deals ?? 153} deals, {meta?.anchors.parent_groups ?? 82} parent groups (thesis)</div>
          <nav className="doors" aria-label="Public channels">
            {DOORS.map((d) => {
              const inner = (<><span className="swatch" style={{ background: d.color }} aria-hidden="true" /><b>{d.label}</b><small>{d.note}</small></>)
              return d.to ? <Link key={d.label} to={d.to} className="door">{inner}</Link>
                : <span key={d.label} className="door" aria-disabled="true">{inner}</span>
            })}
          </nav>
        </div>
      </section>
      <div className="page">
        <section className="section" aria-labelledby="story-outline">
          <span className="kicker">The story, in ten parts</span>
          <h2 id="story-outline">What the network view adds</h2>
          <p className="lede">The scroll story is being built in the next phase. The signature view is finished and appears below.</p>
          <ol className="outline">{CHAPTERS.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ol>
        </section>
        <CourtroomView embedded />
      </div>
    </>
  )
}
