import { useState } from 'react'
import Cat from './components/Cat'
import EntangledPair from './components/EntangledPair'
import './App.css'

const TABS = [
  { id: 'cat', label: "Schrödinger's Cat" },
  { id: 'entanglement', label: 'Entanglement' },
]

function App() {
  const [activeTab, setActiveTab] = useState('cat')

  return (
    <div className="app">
      <header className="header">
        <h1>
          <span>Quantum</span> Entanglement Lab
        </h1>
        <p>Interactive quantum mechanics simulations</p>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === 'cat' && <Cat />}
      {activeTab === 'entanglement' && <EntangledPair />}
    </div>
  )
}

export default App
