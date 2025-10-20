import { NextResponse } from "next/server"
import { getCache, setCache } from "@/src/lib/cache"

// shape of what the page expects
type Source = { href: string; label: string }
type Factor = { key: string; label: string; value: number; reason: string; sources: Source[] }
type ScorePayload = { symbol: string; score: number; factors: Factor[]; updatedAt: string }

const TTL_MS = 1000 * 60 * 10; // 10 minutes

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  const symbol = params.symbol?.toUpperCase()
  if (!symbol) return NextResponse.json({ error: "missing symbol" }, { status: 400 })

  // cache first
  const cached = getCache<ScorePayload>(`score:${symbol}`)
  if (cached) return NextResponse.json(cached, { status: 200 })

  // TODO: Replace this with real vendor/ETL lookups (Yahoo/Polygon/CoinGecko/SEC)
  // For now, generate deterministic demo factors (same idea as computeRiskScore)
  const seed = symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0)
  const rand = (n: number) => ((Math.sin(seed + n) * 1000) % 1)
  const factors: Factor[] = [
    { key: "dilution", label: "Dilution / Share Issuance", value: +(rand(1) - 0.5).toFixed(2) as unknown as number, reason: "Change in OS shares, ATM usage", sources: [{ href: "https://www.sec.gov/edgar/search/", label: "EDGAR" }] },
    { key: "profit", label: "Profitability Trend", value: +(rand(2) - 0.5).toFixed(2) as unknown as number, reason: "EPS and margin trajectory", sources: [{ href: "https://finance.yahoo.com", label: "Yahoo Finance" }] },
    { key: "leverage", label: "Leverage", value: +(rand(3) - 0.5).toFixed(2) as unknown as number, reason: "Net debt / EBITDA shifts", sources: [{ href: "https://www.morningstar.com", label: "Morningstar" }] },
    { key: "insider", label: "Insider & Institutional", value: +(rand(4) - 0.5).toFixed(2) as unknown as number, reason: "Form 4, 13F, new 5% holders", sources: [{ href: "https://www.secform4.com/", label: "Form 4" }] },
    { key: "short", label: "Short Interest", value: +(rand(5) - 0.5).toFixed(2) as unknown as number, reason: "Days-to-cover & utilization", sources: [{ href: "https://iborrowdesk.com", label: "Utilization" }] },
    { key: "options", label: "Options Flow", value: +(rand(6) - 0.5).toFixed(2) as unknown as number, reason: "Put/Call ratio anomalies", sources: [{ href: "https://www.cboe.com/", label: "Cboe" }] },
    { key: "sentiment", label: "News Sentiment", value: +(rand(7) - 0.5).toFixed(2) as unknown as number, reason: "Headline polarity (RAG)", sources: [{ href: "https://news.google.com", label: "News" }] },
  ]
  const raw = factors.reduce((a, b) => a + b.value, 0)
  const score = Math.max(0, Math.min(10, 5 + raw))
  const payload: ScorePayload = { symbol, score, factors, updatedAt: new Date().toISOString() }

  setCache(`score:${symbol}`, payload, TTL_MS)
  return NextResponse.json(payload, { status: 200 })
}
