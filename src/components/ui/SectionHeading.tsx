'use client'
import { motion } from 'framer-motion'

export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
}: {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <motion.div
      className={align === 'center' ? 'text-center' : ''}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {label && (
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-light block mb-2">{label}</span>
      )}
      <h2
        className="text-3xl md:text-5xl lg:text-6xl font-black uppercase text-white/85 tracking-[-0.02em]"
        style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm text-white/30 max-w-xl font-light leading-relaxed mx-auto md:mx-0">
          {description}
        </p>
      )}
    </motion.div>
  )
}
