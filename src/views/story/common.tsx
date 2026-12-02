import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import type { Source } from '../../data/types'

/** Shared building blocks for the one-scroll story (Home). */

export const useReducedMotion = () => {
  const [r, set] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)'); const f = () => set(q.matches)
    q.addEventListener('change', f); return () => q.removeEventListener('change', f)
  }, [])
  return r
}

/** True once the element has scrolled into view (never flips back). */
export function useInView<T extends Element>(threshold = 0.25): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  const [tick, kick] = useState(0)
  useEffect(() => {
    if (seen) return
    if (!ref.current) { const t = window.setTimeout(() => kick((k) => k + 1), 250); return () => window.clearTimeout(t) }
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(ref.current); return () => io.disconnect()
  }, [seen, threshold, tick])
  return [ref, seen]
}

export function useWidth<T extends Element>(fallback = 900): [RefObject<T | null>, number] {
  const ref = useRef<T>(null)
  const [w, setW] = useState(fallback)
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(ref.current); return () => ro.disconnect()
  }, [])
  return [ref, w]
}

/** A local derived figure: cite the research file it comes from. */
export const src = (label: string, type: Source['type'] = 'primary'): Source => ({ label, url: null, type })

interface ChapterProps {
  n: number; id?: string; kicker: string; title: ReactNode; children: ReactNode
  deeper?: { to: string; label: string }[]
}
export function Chapter({ n, kicker, title, children, deeper }: ChapterProps) {
  const hid = `chapter-${n}-title`
  const [ref, seen] = useInView<HTMLElement>(0.08)
  const reduced = useReducedMotion()
  return (
    <section id={`chapter-${n}`} ref={ref} className={`section st-chapter${seen || reduced ? ' is-in' : ''}`} aria-labelledby={hid}>
      <span className="kicker st-kicker"><span className="st-num">{n}</span> {kicker}</span>
      <h2 id={hid} className="st-title">{title}</h2>
      <div className="st-body">
        {children}
        {deeper && deeper.length > 0 && (
          <p className="st-deeper">
            <span>Go deeper</span>
            {deeper.map((d) => <Link key={d.to} to={d.to}>{d.label} →</Link>)}
          </p>
        )}
      </div>
    </section>
  )
}

/** The number that matters in a takeaway line. Colour follows meaning: copper only for thesis money. */
export function Hl({ children, c = 'var(--ink)' }: { children: ReactNode; c?: string }) {
  return <span className="st-hl num" style={{ ['--hl' as string]: c }}>{children}</span>
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="st-prose">{children}</div>
}

/** Chart / Table segmented toggle. */
export function ViewToggle({ mode, set, label }: { mode: 'chart' | 'table'; set: (m: 'chart' | 'table') => void; label: string }) {
  return (
    <div className="seg st-toggle" role="group" aria-label={`${label}: view`}>
      <button type="button" aria-pressed={mode === 'chart'} onClick={() => set('chart')}>Chart</button>
      <button type="button" aria-pressed={mode === 'table'} onClick={() => set('table')}>Table</button>
    </div>
  )
}

/** One tooltip per chart: hover and keyboard focus show the same content. Content is React text (never innerHTML). */
export interface TipState { x: number; y: number; body: ReactNode }
export function useTip(box: RefObject<HTMLElement | null>) {
  const [tip, setTip] = useState<TipState | null>(null)
  const place = (clientX: number, clientY: number, body: ReactNode) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    const x = Math.max(4, Math.min(clientX - r.left + 12, r.width - 264))
    setTip({ x, y: clientY - r.top + 14, body })
  }
  const bind = (body: ReactNode) => ({
    onPointerMove: (e: React.PointerEvent) => place(e.clientX, e.clientY, body),
    onPointerLeave: () => setTip(null),
    onFocus: (e: React.FocusEvent) => { const b = (e.currentTarget as Element).getBoundingClientRect(); place(b.left + 4, b.bottom - 6, body) },
    onBlur: () => setTip(null),
    tabIndex: 0,
  })
  const layer = tip ? <div className="st-tip" role="status" style={{ left: tip.x, top: tip.y }}>{tip.body}</div> : null
  return { bind, layer }
}

export const fmtM = (m: number) => `US$${m.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}m`
export const fmtInt = (n: number) => n.toLocaleString('en-US')
