import RiskGauge from '@/src/components/RiskGauge'
import SourceBadge from '@/src/components/SourceBadge'
import ScoreWaterfall from '@/src/components/ScoreWaterfall'

type Source = { href: string; label: string }
type Factor = { key: string; label: string; value: number; reason: string; sources: Source[] }
type ScorePayload = { symbol: string; score: number; factors: Factor[]; updatedAt: string }

async function getScore(symbol: string): Promise<ScorePayload> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/score/${symbol}`, { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to load score")
  return res.json()
}

type Params = { params: { symbol: string } }

export default async function TickerPage({ params }: Params) {
  const symbol = params.symbol.toUpperCase()
  const { score, factors, updatedAt } = await getScore(symbol)

  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{symbol}</h1>
          <RiskGauge score={score} />
        </div>
        <p className="hush mt-1">Risk score is educational and model-based. Updated: {new Date(updatedAt).toLocaleString()}</p>
      </div>
      <div className="card p-6">
        <h2 className="text-lg font-medium mb-4">Factor Breakdown</h2>
        <ScoreWaterfall factors={factors} />
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {factors.map(f => (
            <div key={f.key} className="bg-black/30 border border-neutral-800 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div className="font-medium">{f.label}</div>
                <div className="text-sm">{f.value > 0 ? '+' : ''}{f.value.toFixed(2)}</div>
              </div>
              <p className="hush mt-1">{f.reason}</p>
              <div className="mt-2 flex gap-2 flex-wrap">
                {f.sources.map((s, i) => <SourceBadge key={i} href={s.href} label={s.label} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
