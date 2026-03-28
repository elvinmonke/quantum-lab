import { useState, useCallback } from 'react'
import { GATES, applyGate, formatAmplitude, measure } from '../utils/quantum'
import ProbabilityBar from './ProbabilityBar'

export default function Cat() {
  const [alpha, setAlpha] = useState(1)
  const [beta, setBeta] = useState(0)
  const [theta, setTheta] = useState(Math.PI / 4)
  const [collapsed, setCollapsed] = useState(null)
  const [measuring, setMeasuring] = useState(false)
  const [history, setHistory] = useState([])
  const [mode, setMode] = useState('gates') // 'gates' or 'measure'

  const probUp = alpha * alpha
  const probDown = beta * beta

  const blochTheta = Math.atan2(beta, alpha) * 2
  const vectorAngle = -(Math.PI / 2 - blochTheta)

  const mProbUp = Math.cos(theta / 2) ** 2
  const upCount = history.filter((h) => h === 0).length
  const downCount = history.filter((h) => h === 1).length

  const handleGate = useCallback((gate) => {
    const result = applyGate(gate, alpha, beta)
    setAlpha(result.alpha)
    setBeta(result.beta)
  }, [alpha, beta])

  const resetGates = useCallback(() => {
    setAlpha(1)
    setBeta(0)
  }, [])

  const handleMeasure = useCallback(() => {
    setMeasuring(true)
    setTimeout(() => {
      const result = measure(mProbUp)
      setCollapsed(result)
      setHistory((prev) => [...prev, result])
      setMeasuring(false)
    }, 600)
  }, [mProbUp])

  const resetMeasure = useCallback(() => setCollapsed(null), [])
  const clearHistory = useCallback(() => { setHistory([]); setCollapsed(null) }, [])

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Schrödinger's Cat</h2>
        <p>
          A qubit in superposition is like Schrödinger's cat — simultaneously alive and dead
          until observed. Apply gates to change the state, or measure to collapse it.
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="controls" style={{ marginBottom: 24 }}>
        <button className={`btn ${mode === 'gates' ? 'primary' : ''}`} onClick={() => setMode('gates')}>
          Quantum Gates
        </button>
        <button className={`btn ${mode === 'measure' ? 'primary' : ''}`} onClick={() => setMode('measure')}>
          Measure & Collapse
        </button>
      </div>

      {mode === 'gates' ? (
        <div className="qubit-display">
          <div className="bloch-sphere">
            <div className="equator" />
            <span className="state-label up">|0⟩</span>
            <span className="state-label down">|1⟩</span>
            <div
              className="state-vector"
              style={{
                height: '90px',
                transform: `translateX(-50%) rotate(${vectorAngle}rad)`,
              }}
            />
          </div>

          <div className="state-info">
            <div className="state-ket">
              <span className="up-color">{formatAmplitude(alpha)}</span>|0⟩ +{' '}
              <span className="down-color">{formatAmplitude(beta)}</span>|1⟩
            </div>
            <div className="probabilities">
              <span className="prob">P(|0⟩) = <strong>{(probUp * 100).toFixed(1)}%</strong></span>
              <span className="prob">P(|1⟩) = <strong>{(probDown * 100).toFixed(1)}%</strong></span>
            </div>
          </div>

          <div className="controls">
            {Object.entries(GATES).map(([key, gate]) => (
              <button key={key} className="btn" onClick={() => handleGate(key)} title={gate.desc}>
                {gate.name}
              </button>
            ))}
            <button className="btn danger" onClick={resetGates}>Reset</button>
          </div>
        </div>
      ) : (
        <div className="qubit-display">
          <div style={{ width: '100%', maxWidth: 400 }}>
            <label style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginBottom: 8 }}>
              State angle (θ): {(theta * 180 / Math.PI).toFixed(0)}°
              &nbsp;&nbsp;|&nbsp;&nbsp;
              P(|0⟩) = {(mProbUp * 100).toFixed(0)}%
              &nbsp;&nbsp;
              P(|1⟩) = {((1 - mProbUp) * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min={0}
              max={Math.PI}
              step={0.01}
              value={theta}
              onChange={(e) => { setTheta(Number(e.target.value)); setCollapsed(null) }}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>

          <div className={`measurement-result ${measuring ? 'measuring' : ''}`}>
            {collapsed === null ? (
              <>
                <div className="state-ket superposition-anim">
                  <span className="up-color">{Math.cos(theta / 2).toFixed(2)}</span>|0⟩ +{' '}
                  <span className="down-color">{Math.sin(theta / 2).toFixed(2)}</span>|1⟩
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                  In superposition — click measure to collapse
                </div>
              </>
            ) : (
              <>
                <div className={`collapsed-state ${collapsed === 0 ? 'up' : 'down'}`}>
                  |{collapsed}⟩
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                  Collapsed to |{collapsed}⟩
                </div>
              </>
            )}
          </div>

          <div className="controls">
            <button
              className="btn primary"
              onClick={collapsed === null ? handleMeasure : resetMeasure}
              disabled={measuring}
            >
              {measuring ? 'Measuring...' : collapsed === null ? 'Measure' : 'Prepare New State'}
            </button>
            {history.length > 0 && (
              <button className="btn danger" onClick={clearHistory}>Clear History</button>
            )}
          </div>

          {history.length > 0 && (
            <div className="measurement-history" style={{ width: '100%', maxWidth: 500 }}>
              <h3>Measurement History ({history.length} runs)</h3>
              <div className="history-grid">
                {history.map((h, i) => (
                  <div key={i} className={`history-dot ${h === 0 ? 'up' : 'down'}`}>|{h}⟩</div>
                ))}
              </div>
              <ProbabilityBar
                leftCount={upCount}
                rightCount={downCount}
                leftLabel="|0⟩"
                rightLabel="|1⟩"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
