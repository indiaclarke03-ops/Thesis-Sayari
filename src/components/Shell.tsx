import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SITE_TITLE, THESIS_SITE_URL } from '../config'
import { useData } from '../data/load'

const NAV: { to: string; label: string; ready: boolean }[] = [
  { to: '/', label: 'Story', ready: true },
  { to: '/courtroom', label: 'Bank to courtroom', ready: true },
  { to: '/explorer', label: 'Explorer', ready: true },
  { to: '/network', label: 'Network', ready: true },
  { to: '/cases', label: 'Case files', ready: true },
  { to: '/coverage', label: 'What Sayari can see', ready: true },
  { to: '/method', label: 'Method', ready: true },
]

export function Shell({ children }: { children: ReactNode }) {
  const { data: meta } = useData<any>('meta')
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="masthead__inner">
          <Link to="/" className="wordmark">{SITE_TITLE.split(' ').slice(0, -1).join(' ')} <span>{SITE_TITLE.split(' ').slice(-1)}</span></Link>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => n.ready
              ? <NavLink key={n.to} to={n.to} end>{n.label}</NavLink>
              : <span key={n.to} className="soon" title="Coming in the next phase">{n.label}</span>)}
          </nav>
          <a className="thesis-link" href={THESIS_SITE_URL}>Read the thesis findings →</a>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="footer__inner">
          <div>
            <strong>{SITE_TITLE}</strong> is an independent extension of the MS thesis{' '}
            <em>{meta?.thesis.title ?? 'Public Money, Corporate Power, and the Ultra-Processed Food Transition'}</em>.{' '}
            <a href={THESIS_SITE_URL}>Read the thesis findings →</a>
          </div>
          <div>
            A link in these records is not evidence of wrongdoing. Thesis money is a lower bound (at least US$6.43bn).
            Amounts of different kinds are never added together.
          </div>
          <div className="num">
            Data version: {meta?.data_version ?? '…'}<br />
            Corporate-registry and trade data: Sayari. Source documents: as cited on each record.
          </div>
        </div>
      </footer>
    </>
  )
}
