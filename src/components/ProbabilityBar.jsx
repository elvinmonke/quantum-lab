export default function ProbabilityBar({ leftCount, rightCount, leftLabel, rightLabel }) {
  const total = leftCount + rightCount
  const leftPct = total ? (leftCount / total) * 100 : 0
  const rightPct = total ? (rightCount / total) * 100 : 0

  return (
    <>
      <div className="stats-bar">
        <div className="up-fill" style={{ width: `${leftPct}%` }} />
        <div className="down-fill" style={{ width: `${rightPct}%` }} />
      </div>
      <div className="stats-labels">
        <span>{leftLabel}: {leftCount} ({leftPct.toFixed(1)}%)</span>
        <span>{rightLabel}: {rightCount} ({rightPct.toFixed(1)}%)</span>
      </div>
    </>
  )
}
