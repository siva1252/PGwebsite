import { Navigate, Route, Routes, useParams } from 'react-router'
import { ChooserPage } from './pages/ChooserPage'
import { NotFoundPage, PgPage } from './pages/PgPage'

/** Contact is a section of the PG page; this keeps its own address working too. */
function ContactRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/pg/${slug}#contact`} replace />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ChooserPage />} />
      <Route path="/pg/:slug" element={<PgPage />} />
      <Route path="/pg/:slug/contact" element={<ContactRedirect />} />
      {/* Old detail-page links from the previous site. */}
      <Route path="/properties/shree-lakshmi-pg" element={<Navigate to="/pg/shree-lakshmi-pg" replace />} />
      <Route path="/properties/*" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
