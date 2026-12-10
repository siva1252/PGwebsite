import { Navigate, Route, Routes } from 'react-router'
import { ChooserPage } from './pages/ChooserPage'
import { NotFoundPage, PgPage } from './pages/PgPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<ChooserPage />} />
      <Route path="/pg/:slug" element={<PgPage />} />
      {/* Old detail-page links from the previous site. */}
      <Route path="/properties/shree-lakshmi-pg" element={<Navigate to="/pg/shree-lakshmi-pg" replace />} />
      <Route path="/properties/*" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
