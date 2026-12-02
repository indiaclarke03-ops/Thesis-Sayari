import { useEffect, useState } from 'react'

export function usePrefersReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)'
  const [r, set] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q); const f = () => set(m.matches)
    m.addEventListener('change', f); return () => m.removeEventListener('change', f)
  }, [])
  return r
}
