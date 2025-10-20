export default function EduPage() {
  return (
    <div className="card p-6 space-y-3">
      <h2 className="text-xl font-semibold">How the Risk Score Works</h2>
      <p className="hush">Your score is a blend of dilution, profitability, leverage, insider/institutional activity, short interest, options anomalies, and sentiment. Each factor contributes positively or negatively.</p>
      <ul className="list-disc pl-6 hush">
        <li>Dilution & Reverse Splits: penalizes frequent issuance and RS.</li>
        <li>Profitability Trend: rewards improving margins/revenue quality.</li>
        <li>Insider & Institutional: rewards net insider buys and concentrated smart money.</li>
        <li>Short Interest: big spikes increase risk.</li>
        <li>Options Flow: unusual put/call activity can flag risk.</li>
      </ul>
    </div>
  )
}
