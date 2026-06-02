import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-black px-6">
      <h1 className="text-6xl md:text-8xl font-black text-white/30 tracking-[-0.03em]" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
        404
      </h1>
      <p className="text-white/20 text-xs tracking-[0.3em] uppercase mt-4 font-light">This page does not exist</p>
      <Link
        href="/"
        className="mt-8 px-8 py-3 border border-white/15 text-white/50 text-xs tracking-[0.3em] uppercase hover:bg-white/10 hover:text-white/80 transition-all duration-500 font-light"
      >
        Return Home
      </Link>
    </div>
  )
}
