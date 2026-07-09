import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Overview from './components/Overview'

export default function App() {
  const [activeNav, setActiveNav] = useState('overview')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="d-flex vh-100 overflow-hidden" style={{ background: '#080c14' }}>
      <Sidebar
        active={activeNav}
        onNavChange={setActiveNav}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((c) => !c)}
      />
      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <Header />
        <main className="flex-grow-1 overflow-auto p-4 p-md-5 p-lg-6">
          <Overview />
        </main>
      </div>
    </div>
  )
}

