import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import './styles/tokens.css'
import './styles/app.css'
import { Shell } from './components/Shell'
import { Home } from './views/Home'
import { CourtroomView } from './views/Courtroom'
import { SITE_TITLE } from './config'

document.title = SITE_TITLE

function NotYet() {
  return (
    <div className="page"><section className="section"><span className="kicker">Coming next</span>
      <h1 className="ct-title">This part of the site is built in the next phase.</h1></section></div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courtroom" element={<div className="page"><CourtroomView /></div>} />
          <Route path="*" element={<NotYet />} />
        </Routes>
      </Shell>
    </HashRouter>
  </StrictMode>,
)
