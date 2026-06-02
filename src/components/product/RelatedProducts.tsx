'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

export default function RelatedProducts({ products, currentId }: { products: Product[]; currentId: string }) {
  const related = products.filter(p => p.id !== currentId).slice(0, 4)
  if (related.length === 0) return null

  return (
    <section className="mt-16 md:mt-24 pt-16 md:pt-20 border-t border-white/5">
      <h2 className="text-white/60 text-lg md:text-2xl font-black uppercase tracking-[-0.02em] mb-8 md:mb-10" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
        Complete the Look
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {related.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link href={`/shop/${product.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5">
                <motion.img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <div className="mt-2.5 px-0.5">
                <h3 className="text-white/60 text-xs tracking-wider truncate font-light group-hover:text-white/80 transition-colors">{product.name}</h3>
                <p className="text-white/25 text-xs mt-0.5 font-light">{formatPrice(product.price)}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
