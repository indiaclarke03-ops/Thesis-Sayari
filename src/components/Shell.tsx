import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SITE_SUBTITLE, SITE_TITLE, THESIS_SITE_URL } from '../config'
import { useData } from '../data/load'

const NAV: { to: string; label: string }[] = [
  { to: '/', label: 'Story' },
  { to: '/courtroom', label: 'Bank to courtroom' },
  { to: '/explorer', label: 'Explorer' },
  { to: '/network', label: 'Network' },
  { to: '/cases', label: 'Case files' },
  { to: '/coverage', label: 'What Sayari can see' },
  { to: '/method', label: 'Method' },
]

export function Shell({ children }: { children: ReactNode }) {
  const { data: meta } = useData<any>('meta')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8)
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f)
  }, [])
  const words = SITE_TITLE.split(' ')
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`masthead${scrolled ? ' is-scrolled' : ''}`}>
        <div className="masthead__inner">
          <Link to="/" className="wordmark" aria-label={`${SITE_TITLE}: home`}>
            <span className="wordmark__mark" aria-hidden="true"><i /><i /></span>
            {words.slice(0, -1).join(' ')} <span>{words.slice(-1)}</span>
          </Link>
          <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            <span aria-hidden="true">{open ? '✕' : '☰'}</span> Menu
          </button>
          <nav id="main-nav" className={`nav${open ? ' is-open' : ''}`} aria-label="Main">
            {NAV.map((n) => <NavLink key={n.to} to={n.to} end>{n.label}</NavLink>)}
            <a className="thesis-link" href={THESIS_SITE_URL}>Read the thesis findings →</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="wordmark wordmark--footer"><span className="wordmark__mark" aria-hidden="true"><i /><i /></span>{SITE_TITLE}</span>
            <p>{SITE_SUBTITLE}.</p>
            <p>An independent extension of the MS thesis <em>{meta?.thesis.title ?? 'Public Money, Corporate Power, and the Ultra-Processed Food Transition'}</em>.{' '}
              <a href={THESIS_SITE_URL}>Read the thesis findings →</a></p>
          </div>
          <div>
            <strong>How to read this site</strong>
            <p>A link in these records is not evidence of wrongdoing. Thesis money is a lower bound (at least US$6.43bn). Amounts of different kinds are never added together.
              Every number carries its source, evidence grade and match confidence (ⓘ).</p>
          </div>
          <div className="num">
            <strong>Data</strong>
            <p>Version: {meta?.data_version ?? '…'}<br />Corporate-registry and trade data: Sayari. Source documents: as cited on each record.<br />
              <Link to="/method">Method</Link> · <Link to="/records">All records (CSV)</Link> · <a href="https://github.com/indiaclarke03-ops/Thesis-Sayari">Code and data</a></p>
          </div>
        </div>
      </footer>
    </>
  )
}
