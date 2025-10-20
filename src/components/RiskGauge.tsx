export default function RiskGauge({ score }: { score: number }) {
  const pct = Math.max(0, Math.min(100, (score/10)*100))
  return (
    <div className="w-48">
      <div className="w-full h-3 rounded-full bg-neutral-800 overflow-hidden">
        <div className="h-full bg-white/80" style={{ width: `${pct}%` }} />
      </div>
      <div className="text-center text-sm mt-1">Score: {score.toFixed(1)} / 10</div>
    </div>
  )
}
