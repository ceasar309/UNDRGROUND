'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductGallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4">
      {/* Thumbnails */}
      <div className="hidden md:flex flex-col gap-3 order-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`relative w-full aspect-square overflow-hidden rounded-lg transition-all duration-300 ${
              selected === i ? 'ring-1 ring-white/30 opacity-100' : 'opacity-50 hover:opacity-80'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="md:col-span-4 order-2 md:order-2 relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5">
        <AnimatePresence mode="wait">
          <motion.img
            key={selected}
            src={images[selected]}
            alt="Product"
            className="w-full h-full object-cover cursor-crosshair"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        {/* Mobile thumbnails */}
        <div className="md:hidden absolute bottom-3 left-3 right-3 flex gap-2 justify-center">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                selected === i ? 'border-white/50' : 'border-transparent opacity-60'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
