export type Factor = {
  key: string
  label: string
  value: number // + increases risk score, - decreases
  reason: string
  sources: { href: string, label: string }[]
}

export async function computeRiskScore(symbol: string): Promise<{ score: number; factors: Factor[] }> {
  // TODO: replace with real ETL/vendor lookups (Yahoo/Polygon/CoinGecko, SEC, etc.)
  // This is a deterministic demo based on ticker name to make the page non-empty.
  const seed = symbol.split('').reduce((a,c)=>a + c.charCodeAt(0), 0)
  const rand = (n:number)=>((Math.sin(seed + n)*1000)%1)
  const factors: Factor[] = [
    { key:'dilution', label:'Dilution / Share Issuance', value: +(rand(1)-0.5).toFixed(2) as unknown as number, reason:'Change in OS shares, ATM usage', sources:[{href:'https://www.sec.gov/edgar/search/', label:'EDGAR'}] },
    { key:'profit', label:'Profitability Trend', value: +(rand(2)-0.5).toFixed(2) as unknown as number, reason:'EPS and margin trajectory', sources:[{href:'https://finance.yahoo.com', label:'Yahoo Finance'}] },
    { key:'leverage', label:'Leverage', value: +(rand(3)-0.5).toFixed(2) as unknown as number, reason:'Net debt / EBITDA shifts', sources:[{href:'https://www.morningstar.com', label:'Morningstar'}] },
    { key:'insider', label:'Insider & Institutional', value: +(rand(4)-0.5).toFixed(2) as unknown as number, reason:'Form 4, 13F, new 5% holders', sources:[{href:'https://www.secform4.com/', label:'Form 4'}] },
    { key:'short', label:'Short Interest', value: +(rand(5)-0.5).toFixed(2) as unknown as number, reason:'Days-to-cover & utilization', sources:[{href:'https://iborrowdesk.com', label:'Utilization'}] },
    { key:'options', label:'Options Flow', value: +(rand(6)-0.5).toFixed(2) as unknown as number, reason:'Put/Call ratio anomalies', sources:[{href:'https://www.cboe.com/', label:'Cboe'}] },
    { key:'sentiment', label:'News Sentiment', value: +(rand(7)-0.5).toFixed(2) as unknown as number, reason:'Headline polarity (RAG)', sources:[{href:'https://news.google.com', label:'News'}] },
  ]
  const raw = factors.reduce((acc, f) => acc + f.value, 0)
  const score = Math.max(0, Math.min(10, 5 + raw)) // center around 5
  return { score, factors }
}
