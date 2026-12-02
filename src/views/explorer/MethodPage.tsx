import { Link } from 'react-router-dom'
import { useData } from '../../data/load'
import { CiteThis } from '../../components/CiteThis'
import { Provenance } from '../../components/Provenance'
import { PUBLISH_SAYARI_DETAIL, SITE_SUBTITLE, SITE_TITLE, SITE_URL } from '../../config'
import './cases/method.css'

const REPO = 'https://github.com/indiaclarke03-ops/Thesis-Sayari'

const LOG: { id: string; title: string }[] = [
  { id: 'S001', title: 'How raw Sayari responses are stored (kept private, never committed)' },
  { id: 'S002', title: 'Workspace' },
  { id: 'S003', title: 'Grade A is not reachable through Sayari as connected' },
  { id: 'S004', title: 'The “Coca-Cola system” label versus equity' },
  { id: 'S005', title: 'Trade-search name filters are unreliable' },
  { id: 'S006', title: 'Pilot run as parallel research agents' },
  { id: 'S007', title: 'Author decisions after the pilot' },
  { id: 'S008', title: 'One lawsuit classification (C1–C5) across all litigant files' },
  { id: 'S009', title: 'Firm × channel matrix overrides' },
  { id: 'S010', title: 'ID-guard false positive repaired' },
  { id: 'S011', title: 'Public data build conventions' },
  { id: 'S012', title: 'Design decisions: channel palette, bank-to-courtroom view' },
]

const CLASSES: { k: string; label: string; text: string; counted: boolean }[] = [
  { k: 'C1', label: 'Common control', counted: true, text: 'The litigant’s controlling parent also controls, or jointly controls, a borrower in a thesis Tier 1 deal (including the two supply-chain Tier 1 deals).' },
  { k: 'C2', label: 'Shared minority holder', counted: false, text: 'The litigant and the borrower share only a minority shareholder.' },
  { k: 'C3', label: 'Joint-venture partner', counted: false, text: 'The link runs through a joint venture.' },
  { k: 'C4', label: 'Non-Tier-1 or historic', counted: false, text: 'The link is to a DFI deal outside Tier 1, or is historic only.' },
  { k: 'C5', label: 'Unconfirmed', counted: false, text: 'A possible link below the publication threshold. Not shown.' },
  { k: 'label_only', label: 'Franchise label only', counted: false, text: 'The litigant shares only a brand or franchise label (for example “Coca-Cola”), not equity.' },
]

const SOURCES: { name: string; what: string }[] = [
  { name: 'The thesis data', what: '153 Tier 1 deals by IFC, EBRD, IDB Invest and EIB to 82 parent groups, at least US$6.43bn (2024 prices), frozen 18 Nov 2026. Used exactly as given.' },
  { name: 'Sayari', what: 'Corporate registries, beneficial-ownership and stock-exchange records, PEP and risk data, and trade records, read through Sayari’s graph. Cited generically on this site.' },
  { name: 'Primary documents', what: 'Lender disclosure pages, annual reports, stock-exchange filings (KAP, ZSE, BSE, EGX), SEC filings, court records. These raise a finding to grade A.' },
  { name: 'Public registers of state support', what: 'EU state-aid transparency (TAM), US federal awards (USAspending), EU tenders (TED), national subsidy and procurement portals, NBIM holdings.' },
  { name: 'Litigation', what: 'Lawsuits against food regulation from the Lighthouse Reports data, as used in the thesis.' },
]

export function MethodPage() {
  const { data: meta } = useData<{ data_version: string; citation: string; counts: Record<string, number>; m5: { c1_common_control: number; named_company_rows: number } }>('meta')
  return (
    <div className="page">
      <article className="section mt" aria-labelledby="mt-title">
        <span className="kicker">Method</span>
        <h1 id="mt-title" className="ct-title">How every record on this site was found, graded and published</h1>
        <p className="mt-key">Every link shown has a source, an evidence grade and a match confidence; anything weaker is left out, and nothing is added across different kinds of money.</p>

        <nav className="mt-toc" aria-label="On this page">
          <a href="#evidence">Evidence standard</a><a href="#published">What is published</a><a href="#m5">Lawsuit classes</a>
          <a href="#units">Units</a><a href="#sources">Data sources</a><a href="#log">Research log</a><a href="#cite">How to cite</a>
        </nav>

        <section id="evidence" className="mt-sec">
          <h2>Evidence standard</h2>
          <p>Each relationship carries two separate judgements: how good the record is (its <em>grade</em>) and how sure the match is that the record is about the same legal entity
            (its <em>confidence</em>). Only grades A and B, at high or medium confidence, are published.</p>
          <dl className="mt-grades">
            <div><dt><span className="badge badge--a">A</span> Primary record</dt><dd>The document itself, retrieved from its official publisher: a registry extract, a stock-exchange disclosure, a lender’s disclosure page, an annual report or a court record, with its URL and retrieval date.</dd></div>
            <div><dt><span className="badge badge--b">B</span> Sayari or reputable secondary</dt><dd>A relationship in Sayari’s graph, or a reputable secondary source. Every Sayari-derived link is grade B unless the underlying primary document was retrieved directly (research log S003, S007).</dd></div>
            <div><dt><span className="badge mt-badge-c">C</span> Not published</dt><dd>One weak or indirect source. Never used in a headline, and not published on this site.</dd></div>
          </dl>
          <p><b>Match confidence</b> (is the Sayari entity the same legal entity as the one in the thesis data?). <em>High</em>: name and country plus a registry ID or address,
            or the parent is named in the lender’s own disclosure. <em>Medium</em>: name, country and sector, with a consistent relationship. <em>Low</em>: name only, or
            conflicting signals; low matches never count in any number and are not published. Trade rows matched from an entity, not a free-text name, count as medium (S005, S011).</p>
          <p>Every number and link carries an <span className="mt-i">i</span> button that opens its source, record date, grade, confidence and research-log entry.</p>
        </section>

        <section id="published" className="mt-sec">
          <h2>What is and isn’t published</h2>
          <ul className="mt-list">
            <li><b>Sayari detail is withheld.</b> The publication switch <code>PUBLISH_SAYARI_DETAIL</code> is <code>{String(PUBLISH_SAYARI_DETAIL)}</code>. Until the author has checked Sayari’s terms,
              Sayari entity IDs, record IDs, graph URLs and source-document names are kept out of the public build; a Sayari-derived record is cited generically, for example
              “Sayari, corporate registry, MEX, 2021”. The build check fails if an ID-like token appears in public data.</li>
            <li><b>Private individuals are counted, never named.</b> An owner who is a private person appears as “private individual” or “3 private individuals”. No name, address,
              date of birth or ID number of a private person is published.</li>
            <li><b>Office-holders are named only with office and dates.</b> A politically exposed person is named only when the record gives both the office and its dates.
              Three people meet that test<Provenance grade="A" confidence="high" source={{ label: 'public/data/people.json', url: null, type: 'primary' }} logId="S011" />;
              others are counted on each firm page. A PEP link is not evidence of wrongdoing.</li>
            <li><b>No research notes.</b> Free-text notes, licensed market data and anything in the private research folder are excluded, and the build check scans for them.</li>
            <li><b>Searched versus not searched.</b> “Not found in the sources searched” is shown as such and is not the same as none. Tier B groups were researched in fewer modules than Tier A groups, and each page says which.</li>
          </ul>
        </section>

        <section id="m5" className="mt-sec">
          <h2>Lawsuit classification (M5)</h2>
          <p>Each lawsuit against food regulation is given one class for the strongest ownership link between its plaintiff and a funded borrower. Only C1 counts in any headline:
            {meta ? <> {meta.m5.c1_common_control} of {meta.m5.named_company_rows} lawsuits brought by a named company</> : ' see Bank to courtroom'}
            <Provenance grade="A" confidence="high" source={{ label: 'research/m5_litigant_links_all.csv', url: null, type: 'primary' }} logId="S008" />.</p>
          <div className="tablewrap" tabIndex={0} role="region" aria-label="Lawsuit classes">
            <table className="table">
              <thead><tr><th scope="col">Class</th><th scope="col">Meaning</th><th scope="col">Counted?</th></tr></thead>
              <tbody>{CLASSES.map((c) => (
                <tr key={c.k}><td><code>{c.k}</code> {c.label}</td><td>{c.text}</td><td>{c.counted ? <b>Yes</b> : 'No, shown behind a toggle and labelled'}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p className="ct-small">The denominator is lawsuits with a named company plaintiff: company rows minus those naming the plaintiff only as “Unknown”. See <Link to="/courtroom">Bank to courtroom</Link>.</p>
        </section>

        <section id="units" className="mt-sec">
          <h2>Units are never added</h2>
          <p>Public money reaches these firms in different forms: thesis DFI commitments, other loans, equity, guarantees, fund holdings at market value, ownership percentages,
            subsidy awards, tax incentives, procurement obligations. Each amount keeps its own <code>amount_type</code> and is shown only in that unit. No page, total or tooltip
            adds amounts of different types; summaries across channels are counts of channels, never sums of money.</p>
          <p>Thesis money is always a lower bound: <b>at least US$6.43bn</b> (US$m, 2024 prices). The thesis’s 42.8% conflict-of-interest share always appears with 26.8%,
            the share when Coca-Cola bottlers are graded on their own conduct.</p>
        </section>

        <section id="sources" className="mt-sec">
          <h2>Data sources</h2>
          <dl className="mt-sources">{SOURCES.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.what}</dd></div>)}</dl>
          <p>What Sayari can see varies hugely by country; read every cross-country comparison with the <Link to="/coverage">coverage scan</Link>.
            All published records are downloadable from the <Link to="/records">records table</Link>.</p>
        </section>

        <section id="log" className="mt-sec">
          <h2>Research log</h2>
          <p>Judgement calls are numbered and kept in <a href={`${REPO}/blob/main/research/RESEARCH_LOG.md`}>research/RESEARCH_LOG.md</a>. Conflicts between the thesis data, Sayari
            and the build rules are kept open in <a href={`${REPO}/blob/main/DATA_QUESTIONS.md`}>DATA_QUESTIONS.md</a> until the author decides; nothing is fixed silently, and no thesis figure is changed.</p>
          <ol className="mt-log">{LOG.map((l) => <li key={l.id}><span className="num">{l.id}</span>{l.title}</li>)}</ol>
          <p>Code, data pipeline and checks: <a href={REPO}>github.com/indiaclarke03-ops/Thesis-Sayari</a>. The build runs six checks (thesis anchors, licence and ID scan, provenance,
            no cross-type sums, people, language) and fails if any fails.</p>
        </section>

        <section id="cite" className="mt-sec">
          <h2>How to cite</h2>
          <p className="mt-cite">{meta?.citation ?? `Clarke, India. 2026. “${SITE_TITLE}: ${SITE_SUBTITLE}.” ${SITE_URL}.`}</p>
          <p>Every page has a “Cite this view” box with the exact address, filters included, and the data version{meta ? ` (${meta.data_version})` : ''}.</p>
        </section>
        <CiteThis viewTitle="Method" />
      </article>
    </div>
  )
}
