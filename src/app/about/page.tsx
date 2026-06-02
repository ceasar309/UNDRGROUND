'use client'
import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'

export default function AboutPage() {
  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-light">About</span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase text-white/85 mt-3 tracking-[-0.02em]" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
                The Underground<br />Movement
              </h1>
            </motion.div>

            <motion.div
              className="space-y-5 text-white/30 text-sm leading-relaxed font-light"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p>
                UNDRGROUND was born from a simple belief: that fashion should feel like something. In a world of
                disposable trends and algorithm-driven design, we chose a different path.
              </p>
              <p>
                Founded in 2020, our brand exists at the intersection of luxury craftsmanship and street culture.
                We draw inspiration from the raw energy of the urban environment — the texture of weathered concrete,
                the geometry of steel and glass, the rhythm of the city.
              </p>
              <p>
                Every garment we produce is a considered object. We work with mills in Italy and Japan, with artisans
                who have spent decades perfecting their craft. Our denim is hand-distressed, our knits are made on
                traditional machines, and our outerwear is constructed with the same attention to detail as
                architectural design.
              </p>
              <p>
                We are not a trend. We are a perspective.
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-white/5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {[
              { number: '2020', label: 'Founded' },
              { number: '50+', label: 'Collections' },
              { number: '12', label: 'Countries' },
              { number: '100%', label: 'Independent' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-white/70 text-2xl md:text-3xl font-black font-display">{stat.number}</p>
                <p className="text-white/25 text-xs tracking-[0.2em] uppercase mt-1 font-light">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </Container>
      </section>
    </>
  )
}
