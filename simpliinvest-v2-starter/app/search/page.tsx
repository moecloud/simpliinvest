'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function SearchPage() {
  const [q, setQ] = useState('AAPL')
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold">Search</h2>
      <div className="mt-3 flex gap-3">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Ticker (e.g., AAPL)" className="px-3 py-2 rounded-xl bg-black/30 border border-neutral-800 w-56" />
        <Link href={`/ticker/${q.toUpperCase()}`} className="px-4 py-2 rounded-xl bg-white/10">Open</Link>
      </div>
    </div>
  )
}
