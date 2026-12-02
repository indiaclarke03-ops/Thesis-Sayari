import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_SUBTITLE, SITE_TITLE, SITE_URL } from '../config'
import { useData } from '../data/load'

/** "Cite this view": Chicago style, with the data version and the exact URL (filters included). */
export function CiteThis({ viewTitle }: { viewTitle: string }) {
  const { data: meta } = useData<any>('meta')
  const loc = useLocation()
  const [copied, setCopied] = useState(false)
  const url = `${SITE_URL}#${loc.pathname}${loc.search}`
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  const text = `Clarke, India. 2026. “${viewTitle}.” In ${SITE_TITLE}: ${SITE_SUBTITLE}. Data version ${meta?.data_version ?? ''}. Accessed ${today}. ${url}.`
  return (
    <details className="cite">
      <summary>Cite this view</summary>
      <p className="cite__text">{text}</p>
      <button type="button" className="btn" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy citation'}</button>
    </details>
  )
}
