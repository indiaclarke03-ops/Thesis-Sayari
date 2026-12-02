import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useData } from '../data/load'
import { THESIS_SITE_URL } from '../config'
import { CourtroomView } from './Courtroom'
import { Provenance } from '../components/Provenance'
import { ChannelTeaser } from './story/ChannelTeaser'
import { ChMoney } from './story/ChMoney'
import { ChAtlas } from './story/ChAtlas'
import { ChState } from './story/ChState'
import { ChPeople } from './story/ChPeople'
import { ChTrade } from './story/ChTrade'
import { ChIntegrity } from './story/ChIntegrity'
import { ChCases, ChCoverage } from './story/ChCasesCoverage'
import { Hl, src, useReducedMotion } from './story/common'
import './story/story.css'

/** Channel doors around the thesis line. Colours are the fixed channel tokens; each door opens its chapter. */
const DOORS = [
  { label: 'Development banks (the thesis)', note: 'IFC · EBRD · EIB · IDB Invest: who really got the money', color: 'var(--ch-thesis)', ch: 2 },
  { label: 'State owners', note: 'Governments and state bodies as shareholders', color: 'var(--ch-state)', ch: 4 },
  { label: 'Sovereign and pension funds', note: 'Public funds holding the same groups', color: 'var(--ch-fund)', ch: 4 },
  { label: 'Lenders as shareholders', note: 'The bank that lent also owned', color: 'var(--ch-owner)', ch: 4 },
  { label: 'The courtroom', note: 'Lawsuits against food regulation', color: 'var(--ch-sued)', ch: 6 },
  { label: 'Other lenders, subsidies, contracts', note: 'Each in its own unit, counted by channel', color: 'var(--ch-dfi)', ch: 1 },
]

const CHAPTERS = ['The other doors', 'Who really gets the money', 'The industry atlas', 'The state inside the industry', 'Officials and firms',
  'From the bank to the courtroom', 'What travels with the money', 'Integrity', 'Case files', 'What Sayari can and can’t see']

/** HashRouter: a door links to "/#chapter-n"; this scrolls to that element id once it exists (data loads lazily). */
function useChapterScroll() {
  const { hash } = useLocation()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!hash.startsWith('#chapter-')) return
    const id = hash === '#chapter-1' ? 'channels' : hash.slice(1)
    let tries = 0; let t = 0
    const go = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      else if (tries++ < 30) t = window.setTimeout(go, 100)
    }
    t = window.setTimeout(go, 80)
    return () => window.clearTimeout(t)
  }, [hash, reduced])
}

export function Home() {
  const { data: meta } = useData<any>('meta')
  const { data: ch } = useData<{ matrix: { group: string; channel_count: number }[] }>('channels')
  const top = ch ? [...ch.matrix].sort((a, b) => b.channel_count - a.channel_count)[0] : null
  const only = ch ? ch.matrix.filter((m) => m.channel_count === 1).length : null
  useChapterScroll()
  return (
    <>
      <section className="hero" id="chapter-1" aria-labelledby="hero-title">
        <div className="hero__inner">
          <span className="eyebrow">An investigation building on the thesis <em>Public Money, Corporate Power, and the Ultra-Processed Food Transition</em></span>
          <h1 id="hero-title">The development banks were only one door.</h1>
          <p>
            Four development banks committed at least US$6.43bn to ultra-processed food manufacturers between 2010 and 2025. Corporate registries,
            trade records and public filings show the same groups reached by other public hands: in court against food rules, owned by states,
            held by sovereign funds, subsidised and contracted.
          </p>
          <div className="copper-line num"><i aria-hidden="true" /> <span>{meta?.anchors.core_t1_label ?? 'at least US$6.43bn'}, {meta?.anchors.t1_deals ?? 153} deals, {meta?.anchors.parent_groups ?? 82} parent groups (thesis)
            <Provenance grade="A" confidence="high" source={{ label: 'Thesis results (lower bound, US$m, 2024 prices)', url: THESIS_SITE_URL, type: 'primary' }} /></span></div>
          <nav className="doors" aria-label="Public channels: jump to a chapter">
            {DOORS.map((d) => (
              <Link key={d.label} to={{ pathname: '/', hash: `#chapter-${d.ch}` }} className="door">
                <span className="swatch" style={{ background: d.color }} aria-hidden="true" /><b>{d.label}</b><small>{d.note}</small>
                <span className="st-door-ch">Chapter {d.ch} ↓</span>
              </Link>
            ))}
          </nav>
          <div id="channels" className="st-hero-strip">
            <span className="kicker st-kicker--navy"><span className="st-num">1</span> The other doors</span>
            <h2 className="st-title st-title--navy">{top ? <>Public hands reach the {top.group} through <Hl c="var(--on-navy)">{top.channel_count} of 8</Hl> channels. For {only} of {ch!.matrix.length} groups, nothing beyond the thesis lenders was found.</> : 'The other doors light up around the same firms.'}</h2>
            <ChannelTeaser />
          </div>
        </div>
      </section>

      <nav className="st-toc page" aria-label="Chapters">
        <ol>{CHAPTERS.map((t, i) => <li key={t}><Link to={{ pathname: '/', hash: `#chapter-${i + 1}` }}><span className="num">{i + 1}</span> {t}</Link></li>)}</ol>
      </nav>

      <div className="page st-story">
        <ChMoney />
        <ChAtlas />
        <ChState />
        <ChPeople />
        <section id="chapter-6" className="st-chapter st-chapter--court" aria-label="Chapter 6: From the bank to the courtroom">
          <CourtroomView embedded />
          <p className="st-deeper"><span>Go deeper:</span><Link to="/courtroom">Full courtroom view →</Link><Link to="/case/pepsico-mexico">PepsiCo Mexico case file →</Link><Link to="/network">Network →</Link></p>
        </section>
        <ChTrade />
        <ChIntegrity />
        <ChCases />
        <ChCoverage />

        <section className="section st-coda" aria-labelledby="coda-title">
          <span className="kicker">What this adds to the thesis</span>
          <h2 id="coda-title" className="st-title">From the deal to the network</h2>
          <div className="st-prose">
            <p>The thesis showed that four development banks committed at least US$6.43bn to ultra-processed food manufacturers, mostly out of public view. Corporate-registry and trade data
              take that finding from the deal to the network. In several cases the groups behind the money are the same groups that went to court against food regulation: 20 of the 140 lawsuits
              brought by named companies came from groups that also control a DFI-funded borrower.
              <Provenance grade="A" confidence="high" source={src('research/m5_litigant_links_all.csv')} logId="S008 (M5)" /></p>
            <p>The state appears inside the industry in more than one role: as lender, as shareholder, and through former ministers on funded boards. None of this is evidence of wrongdoing.
              It shows that regulating with one hand and financing with the other is often literal. The network view also sharpens the thesis’s limits: offshore layers are real but concentrated
              in a few groups, and what can be seen depends heavily on where a firm is registered.</p>
          </div>
          <p className="st-thesis"><a href={THESIS_SITE_URL}>Read the thesis findings →</a></p>
        </section>
      </div>
    </>
  )
}
