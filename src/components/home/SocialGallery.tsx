'use client'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const socialImages = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80',
]

export default function SocialGallery() {
  return (
    <section className="py-24 md:py-32 bg-brand-black">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14">
        <SectionHeading
          align="center"
          label="@undrground"
          title="Follow the Movement"
          description="Tag us for a chance to be featured."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {socialImages.map((src, i) => (
            <motion.a
              key={i}
              href="#"
              className="relative aspect-square overflow-hidden rounded-lg bg-white/5 group cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <motion.img
                src={src}
                alt={`@undrground ${i + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <svg className="w-6 h-6 text-white/0 group-hover:text-white/80 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 011.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772 4.915 4.915 0 01-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.065.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm6.5-.25a1.25 1.25 0 10-2.5 0 1.25 1.25 0 002.5 0zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
