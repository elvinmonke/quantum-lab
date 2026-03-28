import { useState, useCallback } from 'react'
import { BELL_STATES, measureEntangledPair } from '../utils/quantum'
import ProbabilityBar from './ProbabilityBar'

export default function EntangledPair() {
  const [entangled, setEntangled] = useState(false)
  const [bellKey, setBellKey] = useState('Φ+')
  const [qubitA, setQubitA] = useState(null)
  const [qubitB, setQubitB] = useState(null)
  const [measuring, setMeasuring] = useState(null)
  const [history, setHistory] = useState([])

  const currentBell = BELL_STATES[bellKey]
  const sameCount = history.filter((h) => h.a === h.b).length
  const diffCount = history.length - sameCount

  const entanglePair = useCallback(() => {
    setEntangled(true)
    setQubitA(null)
    setQubitB(null)
  }, [])

  const measureQubit = useCallback((which) => {
    if (!entangled || (qubitA !== null && qubitB !== null)) return

    setMeasuring(which)
    setTimeout(() => {
      const result = measureEntangledPair(currentBell, which)
      setQubitA(result.a)
      setQubitB(result.b)
      setHistory((prev) => [...prev, result])
      setMeasuring(null)
    }, 500)
  }, [entangled, qubitA, qubitB, currentBell])

  const reset = useCallback(() => { setQubitA(null); setQubitB(null) }, [])

  const fullReset = useCallback(() => {
    setEntangled(false)
    setQubitA(null)
    setQubitB(null)
    setHistory([])
  }, [])

  const selectBell = useCallback((key) => {
    setBellKey(key)
    setEntangled(false)
    setQubitA(null)
    setQubitB(null)
    setHistory([])
  }, [])

  const renderQubitCard = (label, value, which) => (
    <div
      className={`qubit-card ${entangled ? 'entangled' : ''} ${value !== null ? 'measured' : ''}`}
      onClick={() => measureQubit(which)}
      style={{ cursor: entangled && value === null ? 'pointer' : 'default' }}
    >
      <h3>{label}</h3>
      {!entangled ? (
        <>
          <div className="qubit-state" style={{ color: 'var(--text-dim)' }}>—</div>
          <div className="qubit-detail">Not entangled</div>
        </>
      ) : value === null ? (
        <>
          <div className={`qubit-state superposition ${measuring === which ? 'measuring' : 'superposition-anim'}`}>
            ?
          </div>
          <div className="qubit-detail">Click to measure</div>
        </>
      ) : (
        <>
          <div className={`qubit-state ${value === 0 ? 'state-up' : 'state-down'}`}>
            |{value}⟩
          </div>
          <div className="qubit-detail">Collapsed</div>
        </>
      )}
    </div>
  )

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Entanglement</h2>
        <p>
          Two entangled qubits share a quantum state. Measuring one instantly
          determines the other, regardless of distance. Choose a Bell state and
          measure either qubit to see the correlation.
        </p>
      </div>

      <div className="entanglement-display">
        <div className="controls">
          {Object.entries(BELL_STATES).map(([key, state]) => (
            <button
              key={key}
              className={`btn ${bellKey === key ? 'primary' : ''}`}
              onClick={() => selectBell(key)}
            >
              {state.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 13, color: 'var(--text-dim)', textAlign: 'center' }}>
          {currentBell.desc}
          {currentBell.same ? ' — qubits always match' : ' — qubits always oppose'}
        </div>

        <div className="qubit-pair">
          {renderQubitCard('Qubit A', qubitA, 'A')}

          <div className={`entangle-link ${entangled ? 'active' : ''}`}>
            <div className="link-line" />
            <span className="link-label">{entangled ? 'Entangled' : 'Separate'}</span>
            <div className="link-line" />
          </div>

          {renderQubitCard('Qubit B', qubitB, 'B')}
        </div>

        <div className="controls">
          {!entangled ? (
            <button className="btn primary" onClick={entanglePair}>Entangle Pair</button>
          ) : qubitA !== null ? (
            <button className="btn" onClick={reset}>Prepare New Pair</button>
          ) : null}
          {history.length > 0 && (
            <button className="btn danger" onClick={fullReset}>Full Reset</button>
          )}
        </div>

        {history.length > 0 && (
          <div className="correlation-display">
            <h3>Correlation History ({history.length} measurements)</h3>
            <div className="correlation-grid">
              <div className="correlation-item">
                <div className="pair-label" style={{ color: 'var(--up)' }}>|00⟩</div>
                <div className="pair-count">{history.filter((h) => h.a === 0 && h.b === 0).length} times</div>
              </div>
              <div className="correlation-item">
                <div className="pair-label" style={{ color: 'var(--entangled)' }}>|01⟩</div>
                <div className="pair-count">{history.filter((h) => h.a === 0 && h.b === 1).length} times</div>
              </div>
              <div className="correlation-item">
                <div className="pair-label" style={{ color: 'var(--entangled)' }}>|10⟩</div>
                <div className="pair-count">{history.filter((h) => h.a === 1 && h.b === 0).length} times</div>
              </div>
              <div className="correlation-item">
                <div className="pair-label" style={{ color: 'var(--down)' }}>|11⟩</div>
                <div className="pair-count">{history.filter((h) => h.a === 1 && h.b === 1).length} times</div>
              </div>
            </div>
            <ProbabilityBar
              leftCount={sameCount}
              rightCount={diffCount}
              leftLabel="Same"
              rightLabel="Opposite"
            />
          </div>
        )}
      </div>
    </div>
  )
}
