'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore(s => s.addItem)

  return (
    <div className="group">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
          {product.new && (
            <span className="absolute top-3 left-3 bg-white/90 text-brand-softblack text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 font-medium">
              New
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </Link>
      <div className="mt-3 md:mt-4 px-1">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="text-white/70 text-xs md:text-sm tracking-wider truncate font-light group-hover:text-white/90 transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between mt-1">
          <p className="text-white/30 text-xs tracking-wider font-light">
            {product.comparePrice ? (
              <>
                <span className="text-white/50">{formatPrice(product.price)}</span>
                {' '}
                <span className="line-through text-white/15">{formatPrice(product.comparePrice)}</span>
              </>
            ) : formatPrice(product.price)}
          </p>
          <button
            onClick={(e) => {
              e.preventDefault()
              addItem(product, product.sizes[0], product.colors[0].name)
            }}
            className="text-white/20 hover:text-white/60 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M2 2h2l1.5 7h7L14 5H4.5" /><circle cx="6" cy="13" r="1" /><circle cx="12" cy="13" r="1" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
