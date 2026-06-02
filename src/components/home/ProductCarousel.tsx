'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import SectionHeading from '../ui/SectionHeading'
import { featuredProducts } from '@/data/products'
import { formatPrice } from '@/lib/utils'

export default function ProductCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-softblack overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14 mb-12 md:mb-16">
        <SectionHeading
          label="Featured"
          title="Editor's Pick"
          description="Curated selections from the season's most compelling pieces."
        />
      </div>

      <motion.div className="flex gap-5 md:gap-6 px-4 sm:px-6 md:px-8 lg:px-14" style={{ x }}>
        {[...featuredProducts, ...featuredProducts].map((product, i) => (
          <Link
            key={`${product.id}-${i}`}
            href={`/shop/${product.slug}`}
            className="group flex-shrink-0 w-[260px] md:w-[340px]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5">
              <motion.img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="mt-3 md:mt-4 px-1">
              <h3 className="text-white/70 text-xs md:text-sm tracking-wider truncate font-light">{product.name}</h3>
              <p className="text-white/30 text-xs mt-1 tracking-wider font-light">{formatPrice(product.price)}</p>
            </div>
          </Link>
        ))}
      </motion.div>
    </section>
  )
}
