'use client'
import { motion } from 'framer-motion'

export default function VideoCampaign() {
  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden bg-brand-softblack">
      <div className="absolute inset-0 bg-gradient-to-br from-[#141414] via-[#1d1d1d] to-[#0a0a0a]" />
      <motion.img
        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80"
        alt="Campaign film"
        className="w-full h-full object-cover opacity-50"
        style={{ objectPosition: 'center 30%' }}
        animate={{ scale: [1, 1.05] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/20" />

      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
        <motion.span
          className="text-white/30 text-[10px] tracking-[0.35em] uppercase font-light mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Campaign Film
        </motion.span>
        <motion.h2
          className="text-4xl md:text-7xl lg:text-8xl font-black uppercase text-white/80 text-center tracking-[-0.02em]"
          style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          The Decon<br />struction
        </motion.h2>
        <motion.button
          className="mt-8 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-white/10 hover:border-white/40 transition-all duration-500 group"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <svg className="ml-0.5 w-6 h-6 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </motion.button>
      </div>
    </section>
  )
}
