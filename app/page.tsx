import Link from 'next/link'

export default function Page() {
  return (
    <div className="grid gap-6">
      <section className="card p-6">
        <h1 className="text-2xl font-semibold">Welcome to SimpliInvest</h1>
        <p className="mt-2 hush">Fast, transparent risk scores (0–10) with factor breakdowns and citations.</p>
        <div className="mt-4 flex gap-3">
          <Link href="/search" className="px-4 py-2 rounded-xl bg-white/10">Start searching</Link>
          <Link href="/edu" className="px-4 py-2 rounded-xl bg-white/5">How scores work</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-4">
        <div className="card p-5"><h3 className="font-medium">Dilution & Share Structure</h3><p className="hush">Reverse splits, new issuance, ATM activity</p></div>
        <div className="card p-5"><h3 className="font-medium">Insider & Institutional</h3><p className="hush">Form 4s, 13F concentration</p></div>
        <div className="card p-5"><h3 className="font-medium">Short Interest & Options</h3><p className="hush">Days-to-cover, unusual OI</p></div>
      </section>
    </div>
  )
}
