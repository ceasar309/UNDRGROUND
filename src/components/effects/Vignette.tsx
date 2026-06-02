export default function Vignette() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-40"
      style={{
        background: [
          'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.8) 100%)',
          'linear-gradient(135deg, rgba(212,163,115,0.05) 0%, transparent 40%, transparent 60%, rgba(74,93,35,0.04) 100%)',
        ].join(', '),
      }}
    />
  )
}
