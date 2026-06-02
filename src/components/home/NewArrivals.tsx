'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../shop/ProductCard'
import { newArrivals } from '@/data/products'

export default function NewArrivals() {
  return (
    <section className="py-24 md:py-32 bg-brand-black">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14">
        <SectionHeading
          label="New This Season"
          title="New Arrivals"
          description="The latest additions to the UNDRGROUND collection."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border border-white/15 text-white/50 text-xs tracking-[0.3em] uppercase hover:bg-white/10 hover:text-white/80 hover:border-white/40 transition-all duration-500"
          >
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
