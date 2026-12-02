import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useData } from '../../data/load'
import type { OwnershipEdge } from '../../data/types'
import { CiteThis } from '../../components/CiteThis'
import { Markdown } from '../../components/Markdown'
import { Provenance } from '../../components/Provenance'
import { CASE_GROUP, RULES, restoreMarkdown, ruleFor, summarise, type CaseFile } from './cases/caseText'
import { OwnershipDiagram } from './cases/OwnershipDiagram'
import './cases/cases.css'

interface G { slug: string; parent: string; t1: number; n_t1: number; channel_count: number | null; tier: string; iso3s: string[]; n_lawsuits_thesis: number; peps_named: number; offshore_deals: number }

export function CasePage() {
  const { slug = '' } = useParams()
  const { data: cases, error } = useData<CaseFile[]>('cases')
  const { data: groups } = useData<G[]>('groups')
  const { data: ownership } = useData<OwnershipEdge[]>('ownership')
  const c = cases?.find((x) => x.slug === slug) ?? null
  const md = useMemo(() => (c ? restoreMarkdown(c.markdown) : null), [c])
  const group = groups?.find((g) => g.slug === CASE_GROUP[slug]) ?? null
  const edges = useMemo(() => (group && ownership ? ownership.filter((e) => e.group === group.parent) : []), [group, ownership])

  if (error) return <div className="page"><section className="section"><p role="alert">Could not load the case files ({error}).</p></section></div>
  if (!cases) return <div className="page"><section className="section"><p aria-busy="true">Loading…</p></section></div>
  if (!c || !md) {
    return (
      <div className="page"><section className="section">
        <span className="kicker">Not found</span><h1 className="ct-title">There is no case file at this address.</h1>
        <p><Link to="/cases">See all six case files →</Link></p>
      </section></div>
    )
  }
  const s = summarise(md.markdown)
  const rule = ruleFor(slug)
  const i = RULES.findIndex((r) => r.slug === slug)
  const prev = i > 0 ? RULES[i - 1] : null, next = i >= 0 && i < RULES.length - 1 ? RULES[i + 1] : null

  return (
    <div className="page">
      <article className="section cs-case" aria-labelledby="cs-case-title">
        <nav className="cs-crumb" aria-label="Breadcrumb"><Link to="/cases">Case files</Link> <span aria-hidden="true">/</span> Case {s.number ?? rule?.n}</nav>
        <h1 id="cs-case-title" className="ct-title">{s.title}</h1>
        {rule && (
          <aside className="cs-rule" aria-label="Why this case was selected">
            <span className="kicker">Selected by rule {rule.n} of 6</span>
            <p><b>{rule.rule}.</b> Ranked by: {rule.basis[0].toLowerCase() + rule.basis.slice(1)}. Selected: {rule.selected}.
              <Provenance grade="A" confidence="high" source={{ label: 'research/cases/README.md (selection rules)', url: null, type: 'primary' }} logId="M11" /></p>
          </aside>
        )}
        {s.thesisView && <p className="cs-key">{s.thesisView.replace(/\*\*/g, '')}</p>}
        {group && (
          <dl className="cs-facts">
            <div><dt>Thesis Tier 1 money</dt><dd className="cs-facts__copper">US${group.t1.toLocaleString('en-US', { maximumFractionDigits: 1 })}m
              <Provenance grade="A" confidence="high" source={{ label: 'Thesis data (inputs/thesis/firms.json)', url: null, type: 'primary' }} logId="S007" extra={{ Unit: 'US$m, 2024 prices (lower bound)' }} /></dd></div>
            <div><dt>Tier 1 deals</dt><dd>{group.n_t1}<Provenance grade="A" confidence="high" source={{ label: 'Thesis data (inputs/thesis/deals.json)', url: null, type: 'primary' }} logId="S007" /></dd></div>
            {group.channel_count != null && <div><dt>Public channels found</dt><dd>{group.channel_count} <small>of 8</small>
              <Provenance grade="B" confidence="high" source={{ label: 'research/channel_matrix.csv', url: null, type: 'secondary' }} logId="S009" extra={{ Note: 'a count of channels, never a sum of money' }} /></dd></div>}
            <div><dt>Deal countries</dt><dd>{group.iso3s.length}<Provenance grade="A" confidence="high" source={{ label: 'Thesis data (inputs/thesis/deals.json)', url: null, type: 'primary' }} logId="S007" extra={{ Countries: group.iso3s.join(', ') }} /></dd></div>
            <div><dt>Ownership links</dt><dd>{edges.length}<Provenance grade="B" confidence="high" source={{ label: 'public/data/ownership.json', url: null, type: 'sayari' }} logId="S011" /></dd></div>
          </dl>
        )}
        <div className="cs-links">
          {group
            ? <Link className="btn" to={`/firm/${group.slug}`}>Firm page: {group.parent} →</Link>
            : <Link className="btn" to="/courtroom">PepsiCo is not one of the 82 funded groups: see Bank to courtroom →</Link>}
          <Link className="btn" to={`/network?focus=${encodeURIComponent(group ? `g:${group.slug}` : 'p:pepsico')}`}>See it in the network →</Link>
        </div>

        <div className="cs-body">
          <Markdown source={md.markdown} skipTitle />
        </div>

        {group && edges.length > 0 && (
          <section className="cs-own" aria-labelledby="cs-own-h">
            <h2 id="cs-own-h" className="md-h">Ownership records for {group.parent}</h2>
            <p className="cs-p muted">Drawn from the ownership records behind this site (grade A or B, high or medium confidence), one line per owner → owned link,
              repeated deal paths merged. Shares are as of the date in each record, so layers can come from different years. Sources and grades for every link are in the table view.</p>
            <OwnershipDiagram edges={edges} groupName={group.parent} />
          </section>
        )}

        <nav className="cs-pager" aria-label="Other case files">
          {prev ? <Link to={`/case/${prev.slug}`}>← Case {prev.n}</Link> : <span />}
          <Link to="/cases">All case files</Link>
          {next ? <Link to={`/case/${next.slug}`}>Case {next.n} →</Link> : <span />}
        </nav>
        <CiteThis viewTitle={`Case file: ${s.title}`} />
      </article>
    </div>
  )
}
