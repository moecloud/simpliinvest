'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ComparePage() {
  const [tickers, setTickers] = useState('AAPL, MSFT, NVDA')
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold">Compare</h2>
      <input className="mt-3 w-full px-3 py-2 rounded-xl bg-black/30 border border-neutral-800"
        value={tickers} onChange={e=>setTickers(e.target.value)} />
      <p className="hush mt-2">Comma-separated tickers</p>
      <Link href={`/compare/${encodeURIComponent(tickers)}`} className="inline-block mt-3 px-4 py-2 rounded-xl bg-white/10">Compare</Link>
    </div>
  )
}
