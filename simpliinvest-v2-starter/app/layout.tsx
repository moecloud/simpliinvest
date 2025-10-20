import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'SimpliInvest',
  description: 'AI-powered risk insights for Stocks, ETFs, and Crypto',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="sticky top-0 z-20 backdrop-blur border-b border-neutral-800 bg-neutral-950/70">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
            <Link href="/" className="font-semibold">SimpliInvest</Link>
            <div className="flex gap-4 text-sm">
              <Link href="/search">Search</Link>
              <Link href="/compare">Compare</Link>
              <Link href="/edu">Education</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
        <footer className="max-w-6xl mx-auto px-4 pb-10 hush">
          Educational use only. Not investment advice.
        </footer>
      </body>
    </html>
  )
}
