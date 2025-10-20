type Factor = { key: string; label: string; value: number; reason: string; sources: {href: string; label: string;}[] }
export default function ScoreWaterfall({ factors }: { factors: Factor[] }) {
  const total = factors.reduce((a,b)=>a+b.value,0)
  return (
    <div className="mb-2">
      <div className="hush">Net factor impact: {total > 0 ? '+' : ''}{total.toFixed(2)}</div>
      <div className="mt-3 grid gap-2">
        {factors.map(f => (
          <div key={f.key} className="flex items-center gap-3">
            <div className="w-40 text-sm">{f.label}</div>
            <div className="flex-1 h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div className="h-full bg-white/70" style={{ width: `${Math.min(100, Math.abs(f.value)*10)}%`, transform: `translateX(${f.value<0?'-':''}0%)` }} />
            </div>
            <div className="w-16 text-right text-sm">{f.value>0?'+':''}{f.value.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
