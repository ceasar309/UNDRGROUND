'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-brand-softblack z-[70] shadow-2xl border-l border-white/5"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div>
                  <h3 className="text-white/70 text-sm tracking-[0.2em] uppercase font-light">Cart</h3>
                  <p className="text-white/20 text-[10px] tracking-[0.2em] mt-0.5">{totalItems()} {totalItems() === 1 ? 'item' : 'items'}</p>
                </div>
                <button onClick={closeCart} className="text-white/30 hover:text-white/70 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M4 4l10 10M14 4L4 14" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {items.length === 0 ? (
                  <div className="text-center pt-16">
                    <p className="text-white/20 text-xs tracking-[0.2em] uppercase">Your cart is empty</p>
                    <Link href="/shop" onClick={closeCart} className="inline-block mt-4 text-white/40 hover:text-white/70 text-[10px] tracking-[0.3em] uppercase border-b border-white/20 pb-0.5 transition-colors">
                      Continue Shopping
                    </Link>
                  </div>
                ) : (
                  items.map(item => (
                    <motion.div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      className="flex gap-4 pb-5 border-b border-white/5"
                      layout
                      exit={{ opacity: 0, x: 50 }}
                    >
                      <div className="relative w-20 h-24 flex-shrink-0 overflow-hidden rounded-lg bg-white/5">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white/70 text-xs tracking-wider truncate">{item.product.name}</h4>
                        <p className="text-white/25 text-[10px] mt-1 font-light">{item.size} / {item.color}</p>
                        <p className="text-white/50 text-xs mt-1 font-light">{formatPrice(item.product.price)}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                            className="text-white/30 hover:text-white/70 transition-colors"
                          >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 7h8" /></svg>
                          </button>
                          <span className="text-white/60 text-xs tabular-nums">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                            className="text-white/30 hover:text-white/70 transition-colors"
                          >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M7 3v8M3 7h8" /></svg>
                          </button>
                          <button
                            onClick={() => removeItem(item.product.id, item.size, item.color)}
                            className="ml-auto text-white/20 hover:text-white/50 transition-colors"
                          >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 3l8 8M11 3l-8 8" /></svg>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 border-t border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-light">Total</span>
                    <span className="text-white/80 text-lg font-light">{formatPrice(totalPrice())}</span>
                  </div>
                  <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-white/80 text-xs tracking-[0.3em] uppercase transition-all duration-500">
                    Checkout
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
