export const GATES = {
  H: { name: 'H (Hadamard)', desc: 'Equal superposition' },
  X: { name: 'X (NOT)', desc: 'Flip the qubit' },
  Z: { name: 'Z (Phase)', desc: 'Phase flip' },
}

export function applyGate(gate, alpha, beta) {
  switch (gate) {
    case 'H': {
      const newAlpha = (alpha + beta) / Math.SQRT2
      const newBeta = (alpha - beta) / Math.SQRT2
      return { alpha: Number(newAlpha.toFixed(6)), beta: Number(newBeta.toFixed(6)) }
    }
    case 'X':
      return { alpha: beta, beta: alpha }
    case 'Z':
      return { alpha, beta: -beta }
    default:
      return { alpha, beta }
  }
}

export function formatAmplitude(val) {
  const abs = Math.abs(val)
  if (Math.abs(abs - 1) < 0.001) return val < 0 ? '-1' : '1'
  if (abs < 0.001) return '0'
  if (Math.abs(abs - 1 / Math.SQRT2) < 0.001) return val < 0 ? '-1/√2' : '1/√2'
  return val.toFixed(3)
}

export function measure(prob0) {
  return Math.random() < prob0 ? 0 : 1
}

export const BELL_STATES = {
  'Φ+': { label: '|Φ⁺⟩', desc: '(|00⟩ + |11⟩)/√2', same: true },
  'Φ-': { label: '|Φ⁻⟩', desc: '(|00⟩ - |11⟩)/√2', same: true },
  'Ψ+': { label: '|Ψ⁺⟩', desc: '(|01⟩ + |10⟩)/√2', same: false },
  'Ψ-': { label: '|Ψ⁻⟩', desc: '(|01⟩ - |10⟩)/√2', same: false },
}

export function measureEntangledPair(bellState, which) {
  const firstResult = Math.random() < 0.5 ? 0 : 1
  const secondResult = bellState.same ? firstResult : 1 - firstResult

  if (which === 'A') {
    return { a: firstResult, b: secondResult }
  }
  return { a: secondResult, b: firstResult }
}
