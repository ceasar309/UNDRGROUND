'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

export default function ProductInfo({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '')
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore(s => s.addItem)
  const openCart = useCartStore(s => s.openCart)

  const handleAdd = () => {
    addItem(product, selectedSize, selectedColor, quantity)
    openCart()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-light">{product.category}</p>
      <h1 className="text-2xl md:text-4xl font-black uppercase text-white/85 mt-2 tracking-[-0.02em]" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
        {product.name}
      </h1>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-white/70 text-xl md:text-2xl font-light">{formatPrice(product.price)}</span>
        {product.comparePrice && (
          <span className="text-white/20 line-through text-sm">{formatPrice(product.comparePrice)}</span>
        )}
      </div>

      <p className="mt-6 text-white/30 text-sm leading-relaxed font-light">{product.description}</p>

      {/* Colors */}
      {product.colors.length > 0 && (
        <div className="mt-8">
          <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3 font-light">Color: {selectedColor}</p>
          <div className="flex gap-2">
            {product.colors.map(c => (
              <button
                key={c.hex}
                onClick={() => setSelectedColor(c.name)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  selectedColor === c.name ? 'border-white/60 scale-110' : 'border-white/10 hover:border-white/30'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      <div className="mt-6">
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3 font-light">Size: {selectedSize}</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map(s => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`px-4 py-2 text-xs tracking-wider border transition-all duration-300 font-light ${
                selectedSize === s
                  ? 'border-white/40 text-white/80 bg-white/10'
                  : 'border-white/10 text-white/30 hover:border-white/30'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="mt-6 flex items-center gap-4">
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-light">Qty</span>
        <div className="flex items-center gap-3 border border-white/10 px-3 py-1.5">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-white/30 hover:text-white/70 transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 7h8" /></svg>
          </button>
          <span className="text-white/60 text-sm tabular-nums w-6 text-center">{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} className="text-white/30 hover:text-white/70 transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M7 3v8M3 7h8" /></svg>
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <motion.button
        onClick={handleAdd}
        className="mt-8 w-full py-3.5 bg-white/10 border border-white/20 text-white/70 text-xs tracking-[0.3em] uppercase hover:bg-white/20 hover:text-white/90 transition-all duration-500 font-light"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        Add to Cart — {formatPrice(product.price * quantity)}
      </motion.button>

      {/* Details */}
      <div className="mt-8 space-y-3 pt-6 border-t border-white/5">
        {[{ label: 'Material', value: 'Premium Italian fabric' }, { label: 'Fit', value: 'True to size' }, { label: 'Origin', value: 'Made in Italy' }].map(d => (
          <div key={d.label} className="flex justify-between text-xs">
            <span className="text-white/25 font-light">{d.label}</span>
            <span className="text-white/40 font-light">{d.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
