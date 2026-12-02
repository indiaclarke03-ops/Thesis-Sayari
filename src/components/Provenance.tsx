import { useEffect, useId, useRef, useState } from 'react'
import type { Source } from '../data/types'

export interface ProvProps {
  grade?: string | null
  confidence?: string | null
  source?: Source | null
  date?: string | number | null
  logId?: string
  extra?: Record<string, string | number | null | undefined>
}

const GRADE_TEXT: Record<string, string> = {
  A: 'A: primary record from its official publisher',
  B: 'B: Sayari relationship or reputable secondary source',
}

/** ⓘ on every number and link: source type, record date, confidence, evidence grade, research-log ID. */
export function Provenance({ grade, confidence, source, date, logId, extra }: ProvProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close) }
  }, [open])
  return (
    <span className="prov" ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} aria-label="Source and evidence grade" onClick={() => setOpen(!open)}>i</button>
      {open && (
        <span className="prov__pop" id={id} role="dialog" aria-label="Provenance">
          <dl>
            <dt>Grade</dt><dd>{grade ? GRADE_TEXT[grade] ?? grade : 'n/a'}</dd>
            <dt>Confidence</dt><dd>{confidence ?? 'n/a'} (same legal entity)</dd>
            <dt>Source</dt>
            <dd>{source?.url ? <a href={source.url} target="_blank" rel="noreferrer">{source.label}</a> : source?.label ?? 'n/a'}</dd>
            {date != null && date !== '' && (<><dt>Record date</dt><dd>{date}</dd></>)}
            {extra && Object.entries(extra).filter(([, v]) => v != null && v !== '').map(([k, v]) => (
              <span key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></span>
            ))}
            <dt>Log</dt><dd>{logId ?? 'research/RESEARCH_LOG.md'}</dd>
          </dl>
        </span>
      )}
    </span>
  )
}
