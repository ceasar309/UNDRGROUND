'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const campaignImages = [
  { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=80', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&q=80', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80', span: 'col-span-1 row-span-1' },
]

export default function CampaignGallery() {
  return (
    <section className="py-24 md:py-32 bg-brand-softblack">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14">
        <SectionHeading
          label="Campaign"
          title="FW 2026 Editorial"
          description="Shot on location in the urban landscape. A study in texture, shadow, and form."
        />

        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[280px]">
          {campaignImages.map((img, i) => (
            <motion.div
              key={i}
              className={`${img.span} relative overflow-hidden rounded-xl bg-white/5 group cursor-pointer`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <motion.img
                src={img.src}
                alt={`Campaign ${i + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
