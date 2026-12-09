import { Route, Routes } from 'react-router'
import { WhatsAppFloat } from './components/common/WhatsAppFloat'
import { HomePage } from './pages/HomePage'
import { PropertyPage } from './pages/PropertyPage'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/properties/:slug" element={<PropertyPage />} />
        <Route path="*" element={<PropertyPage />} />
      </Routes>
      <WhatsAppFloat />
    </>
  )
}

export default App
