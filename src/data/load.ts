import { useEffect, useState } from 'react'

const cache = new Map<string, Promise<unknown>>()

/** Fetch a public/data file once per session (paths are relative so the static build is portable). */
export function loadData<T>(name: string): Promise<T> {
  if (!cache.has(name)) {
    cache.set(name, fetch(`${import.meta.env.BASE_URL}data/${name}.json`).then((r) => {
      if (!r.ok) throw new Error(`data/${name}.json: ${r.status}`)
      return r.json()
    }))
  }
  return cache.get(name) as Promise<T>
}

export function useData<T>(name: string): { data: T | null; error: string | null } {
  const [state, set] = useState<{ data: T | null; error: string | null }>({ data: null, error: null })
  useEffect(() => {
    let live = true
    loadData<T>(name).then((data) => live && set({ data, error: null }), (e) => live && set({ data: null, error: String(e) }))
    return () => { live = false }
  }, [name])
  return state
}

export const fmtUsd = (m: number) => `US$${m >= 1000 ? (m / 1000).toFixed(2) + 'bn' : m.toFixed(1) + 'm'}`
