'use client'
import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

const lookbookImages = [
  { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=900&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=80', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=80', span: 'col-span-1 row-span-1' },
]

export default function LookbookPage() {
  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <SectionHeading
            label="Lookbook"
            title="FW 2026"
            description="A visual journey through the season. Shot entirely on location."
          />

          <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[300px]">
            {lookbookImages.map((img, i) => (
              <motion.div
                key={i}
                className={`${img.span} relative overflow-hidden rounded-xl bg-white/5 group cursor-pointer`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
              >
                <motion.img
                  src={img.src}
                  alt={`Lookbook ${i + 1}`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
