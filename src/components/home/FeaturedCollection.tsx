'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionHeading from '../ui/SectionHeading'
import { collections } from '@/data/products'

export default function FeaturedCollection() {
  return (
    <section className="py-24 md:py-32 bg-brand-black">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14">
        <SectionHeading
          label="Collections"
          title="Featured Stories"
          description="Each collection is a chapter in an ongoing narrative of urban luxury."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection, i) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/collections/${collection.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-white/5">
                  <motion.img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white/80 text-xl md:text-2xl font-black uppercase tracking-wide" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
                      {collection.name}
                    </h3>
                    <p className="text-white/35 text-xs mt-1.5 font-light leading-relaxed line-clamp-2">{collection.description}</p>
                    <span className="inline-block mt-3 text-white/40 group-hover:text-white/70 text-[10px] tracking-[0.3em] uppercase transition-colors">
                      View Collection &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
