import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './styles/tokens.css'
import './styles/app.css'
import { Shell } from './components/Shell'
import { Home } from './views/Home'
import { CourtroomView } from './views/Courtroom'
import { ExplorerIndex } from './views/explorer/ExplorerIndex'
import { MatrixPage } from './views/explorer/MatrixPage'
import { RecordsPage } from './views/explorer/RecordsPage'
import { FirmPage } from './views/explorer/FirmPage'
import { BodyPage } from './views/explorer/BodyPage'
import { CountryPage } from './views/explorer/CountryPage'
import { NetworkPage } from './views/explorer/NetworkPage'
import { CasesPage } from './views/explorer/CasesPage'
import { CasePage } from './views/explorer/CasePage'
import { CoveragePage } from './views/explorer/CoveragePage'
import { MethodPage } from './views/explorer/MethodPage'
import { SITE_TITLE } from './config'

document.title = SITE_TITLE

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { if (!location.hash.includes('#chapter-')) window.scrollTo(0, 0) }, [pathname])
  return null
}

function NotFound() {
  return <div className="page"><section className="section"><span className="kicker">Not found</span><h1 className="ct-title">There is no page at this address.</h1></section></div>
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ScrollTop />
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courtroom" element={<div className="page"><CourtroomView /></div>} />
          <Route path="/explorer" element={<ExplorerIndex />} />
          <Route path="/matrix" element={<MatrixPage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/firm/:slug" element={<FirmPage />} />
          <Route path="/body/:slug" element={<BodyPage />} />
          <Route path="/country/:iso3" element={<CountryPage />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/case/:slug" element={<CasePage />} />
          <Route path="/coverage" element={<CoveragePage />} />
          <Route path="/method" element={<MethodPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </HashRouter>
  </StrictMode>,
)
