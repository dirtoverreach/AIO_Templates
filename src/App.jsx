import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import TemplateViewer from './components/TemplateViewer'

export default function App() {
  const [activeTemplate, setActiveTemplate] = useState(null)

  return (
    <>
      <Navbar onLogoClick={() => setActiveTemplate(null)} />

      {activeTemplate ? (
        <TemplateViewer
          template={activeTemplate}
          onClose={() => setActiveTemplate(null)}
        />
      ) : (
        <Home onSelectTemplate={setActiveTemplate} />
      )}
    </>
  )
}
