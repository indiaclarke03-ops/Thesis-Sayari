import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { THESIS_SITE_URL } from './config'

// Phase 3 placeholder. The design shell and views arrive in Phase 4.
function App() {
  return (
    <main style={{ fontFamily: 'system-ui', padding: '2rem', maxWidth: 640 }}>
      <h1>Every Public Hand</h1>
      <p>Data pipeline ready. Site in progress.</p>
      <p><a href={THESIS_SITE_URL}>Read the thesis findings →</a></p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
