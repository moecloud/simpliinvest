# SimpliInvest (v2 starter)

A Next.js 14 + Tailwind starter wired for your risk‑score product.

## Quickstart
```bash
pnpm i # or npm i / yarn
cp .env.example .env.local  # fill in keys
pnpm dev
```

## Routes
- `/` — landing
- `/search` — open a ticker
- `/ticker/[symbol]` — factor waterfall + citations
- `/compare` — skeleton compare view
- `/edu` — explainer

## Next steps
- Replace `computeRiskScore()` with your ETL/vendor pipeline
- Add auth (Firebase/Auth) and storage (Firestore) as needed
- Deploy to Firebase Hosting or Vercel
- Wire Stripe + trials if monetizing

Generated 2025-10-20.
