'use client'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

export default function BrandStory() {
  return (
    <section className="py-24 md:py-32 bg-brand-black">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-2xl"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80"
              alt="UNDRGROUND story"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 20%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-light">Our Story</span>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase text-white/85 mt-3 tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
            >
              Born from the<br />concrete
            </h2>
            <div className="mt-6 space-y-4 text-white/30 text-sm leading-relaxed font-light">
              <p>
                UNDRGROUND was founded in the intersection of luxury fashion and street culture. We believe
                clothing should tell a story — of the city, of the individual, of the moment.
              </p>
              <p>
                Every piece in our collection is designed with intention. We source the finest materials from
                around the world and work with artisans who treat each garment as a canvas.
              </p>
              <p>
                This is not fast fashion. This is a commitment to quality, to durability, and to design
                that transcends seasons.
              </p>
            </div>
            <div className="mt-8 flex gap-8">
              {['Est. 2020', 'Artisan Made', 'Premium Materials'].map(item => (
                <div key={item}>
                  <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase font-light">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
