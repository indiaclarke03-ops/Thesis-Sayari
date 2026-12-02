import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

/** Filter state lives in the URL (?key=value) so every view is shareable and citable. */
export function useUrlState(key: string, fallback = ''): [string, (v: string) => void] {
  const [params, setParams] = useSearchParams()
  const value = params.get(key) ?? fallback
  const set = useCallback((v: string) => {
    setParams((p) => { const n = new URLSearchParams(p); if (!v || v === fallback) n.delete(key); else n.set(key, v); return n }, { replace: true })
  }, [key, fallback, setParams])
  return [value, set]
}
