'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { collections } from '@/data/products'

export default function CollectionsPage() {
  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <SectionHeading label="Collections" title="The Stories" description="Each collection exists as its own world within the UNDRGROUND universe." />

          <div className="mt-12 md:mt-16 space-y-16 md:space-y-24">
            {collections.map((collection, i) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                <Link href={`/collections/${collection.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                  <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <motion.img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.8 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase font-light">Collection 0{i + 1}</span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase text-white/80 mt-2 tracking-[-0.02em] group-hover:text-white transition-colors duration-500" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
                      {collection.name}
                    </h2>
                    <p className="mt-4 text-white/30 text-sm leading-relaxed font-light max-w-md">{collection.description}</p>
                    <span className="inline-block mt-6 text-white/40 group-hover:text-white/70 text-xs tracking-[0.3em] uppercase transition-colors duration-300 font-light border-b border-white/20 pb-0.5">
                      Explore Collection &rarr;
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
