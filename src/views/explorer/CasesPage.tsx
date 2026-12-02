import { Link } from 'react-router-dom'
import { useData } from '../../data/load'
import { CiteThis } from '../../components/CiteThis'
import { Provenance } from '../../components/Provenance'
import { RULES, restoreMarkdown, summarise, type CaseFile } from './cases/caseText'
import './cases/cases.css'

export function CasesPage() {
  const { data: cases, error } = useData<CaseFile[]>('cases')
  if (error) return <div className="page"><section className="section"><p role="alert">Could not load the case files ({error}).</p></section></div>
  if (!cases) return <div className="page"><section className="section"><p aria-busy="true">Loading…</p></section></div>
  const bySlug = new Map(cases.map((c) => [c.slug, c]))
  return (
    <div className="page">
      <section className="section cs" aria-labelledby="cs-title">
        <span className="kicker">Case files</span>
        <h1 id="cs-title" className="ct-title">Six groups, read closely</h1>
        <p className="cs-key">Six groups where the records show public money, public owners and public courts meeting in one place, each chosen by a fixed rule.</p>
        <p className="lede">
          Each dossier follows one group through its funding, its owners, the other public channels that reach it and, where the records name one,
          the office-holder involved. The six were picked by fixed rules, set before the files were written, not by how striking the story is.
        </p>

        <ol className="cs-cards">
          {RULES.map((r) => {
            const c = bySlug.get(r.slug)
            if (!c) return null
            const s = summarise(restoreMarkdown(c.markdown).markdown)
            return (
              <li key={r.slug} className="cs-card">
                <span className="cs-card__n num">Case {s.number ?? r.n}</span>
                <h2 className="cs-card__t"><Link to={`/case/${r.slug}`}>{s.title}</Link></h2>
                <p className="cs-card__rule"><span className="kicker">Rule {r.n}</span> {r.rule}</p>
                {s.thesisView && (
                  <p className="cs-card__tv"><b>Thesis view.</b> {s.thesisView.replace(/\*\*/g, '')}
                    <Provenance grade="A" confidence="high" source={{ label: 'Thesis data (inputs/thesis/deals.json)', url: null, type: 'primary' }} logId="S007" /></p>
                )}
                <Link className="cs-card__go" to={`/case/${r.slug}`}>Read the case file →</Link>
              </li>
            )
          })}
        </ol>

        <h2 className="cs-h2">How the six were chosen</h2>
        <p className="cs-p">Six dossiers, chosen in this order. If a rule picks a group that an earlier rule already chose, the next-ranked group is used.</p>
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Case selection rules">
          <table className="table">
            <caption className="sr-only">Case-file selection rules, in the order they were applied</caption>
            <thead><tr><th scope="col">#</th><th scope="col">Rule</th><th scope="col">Ranking basis</th><th scope="col">Selected</th></tr></thead>
            <tbody>
              {RULES.map((r) => (
                <tr key={r.n}>
                  <td className="num">{r.n}</td>
                  <td>{r.rule}</td>
                  <td>{r.basis}</td>
                  <td><Link to={`/case/${r.slug}`}>{r.selected}</Link>
                    <Provenance grade="A" confidence="high" source={{ label: 'research/cases/README.md (selection rules)', url: null, type: 'primary' }} logId="M11" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ct-small">Units are never added across channels. Thesis amounts are US$m (2024 prices), as given in the thesis.
          Channel counts come from the <Link to="/matrix">firm × channel matrix</Link>.</p>
        <CiteThis viewTitle="Case files" />
      </section>
    </div>
  )
}
