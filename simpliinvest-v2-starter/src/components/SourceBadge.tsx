import Link from 'next/link'
export default function SourceBadge({ href, label }: { href: string, label: string }) {
  return (
    <Link href={href} target="_blank" className="text-xs px-2 py-1 rounded-lg bg-white/5 border border-neutral-800 hover:bg-white/10">
      {label}
    </Link>
  )
}
