'use client'
import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import FilmGrain from '../effects/FilmGrain'
import Vignette from '../effects/Vignette'

gsap.registerPlugin(ScrollTrigger)

const images = {
  hero: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80',
  card1: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
  card2: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
  card3: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80',
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { damping: 25, stiffness: 150, mass: 0.3 })
  const springY = useSpring(mouseY, { damping: 25, stiffness: 150, mass: 0.3 })

  const imgX = useTransform(springX, [-1, 1], [-12, 12])
  const imgY = useTransform(springY, [-1, 1], [-12, 12])
  const textX = useTransform(springX, [-1, 1], [20, -20])
  const textY = useTransform(springY, [-1, 1], [10, -10])

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      mouseX.set((e.clientX - cx) / cx)
      mouseY.set((e.clientY - cy) / cy)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  useEffect(() => {
    if (!containerRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.8, ease: 'power3.out', delay: 0.4 }
      )
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: self => {
          gsap.set(containerRef.current, { scale: 1 - self.progress * 0.04, opacity: 1 - self.progress * 0.3 })
        },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-brand-softblack">
      <div className="absolute inset-0 bg-gradient-to-br from-[#141414] via-[#1d1d1d] to-[#0a0a0a]" />
      <FilmGrain opacity={0.04} />
      <Vignette />

      {/* Warm film burn */}
      <div className="absolute inset-0 pointer-events-none z-10" style={{
        background: 'radial-gradient(ellipse at 15% 20%, rgba(212,163,115,0.08) 0%, transparent 50%), radial-gradient(ellipse at 85% 80%, rgba(74,93,35,0.06) 0%, transparent 40%)',
      }} />

      {/* Main hero image */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[75%] md:w-[70%] lg:w-[65%] h-[70vh] md:h-[80vh]"
        style={{ x: imgX, y: imgY }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
          <div className="absolute inset-0 bg-gradient-to-l from-black/10 via-transparent to-black/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
          <motion.img
            src={images.hero}
            alt="UNDRGROUND FW 2026"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 25%', filter: 'contrast(1.02) brightness(1.01) saturate(0.95)' }}
            animate={{ scale: [1, 1.04] }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      {/* Floating editorial cards */}
      <motion.div
        className="absolute top-[12%] right-[4%] w-[100px] h-[130px] md:w-[130px] md:h-[170px] z-20 hidden sm:block"
        style={{ x: useTransform(springX, [-1, 1], [-25, 25]), y: useTransform(springY, [-1, 1], [-20, 20]) }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        <div className="w-full h-full rounded-xl overflow-hidden shadow-lg shadow-black/40 rotate-[5deg]">
          <img src={images.card1} alt="" className="w-full h-full object-cover" />
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-[18%] left-[5%] w-[80px] h-[105px] md:w-[110px] md:h-[140px] z-20 hidden sm:block"
        style={{ x: useTransform(springX, [-1, 1], [20, -20]), y: useTransform(springY, [-1, 1], [25, -25]) }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 1.1 }}
      >
        <div className="w-full h-full rounded-xl overflow-hidden shadow-lg shadow-black/40 -rotate-[4deg]">
          <img src={images.card2} alt="" className="w-full h-full object-cover" />
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-[28%] right-[10%] w-[70px] h-[90px] md:w-[90px] md:h-[115px] z-20 hidden md:block"
        style={{ x: useTransform(springX, [-1, 1], [-15, 15]), y: useTransform(springY, [-1, 1], [15, -15]) }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 1.4 }}
      >
        <div className="w-full h-full rounded-xl overflow-hidden shadow-lg shadow-black/40 rotate-[8deg]">
          <img src={images.card3} alt="" className="w-full h-full object-cover" />
        </div>
      </motion.div>

      {/* Text content overlay */}
      <motion.div
        className="absolute left-6 sm:left-10 md:left-14 lg:left-16 bottom-24 md:bottom-32 z-20 max-w-xl"
        style={{ x: textX, y: textY }}
      >
        <motion.p
          className="text-white/40 text-[10px] md:text-xs tracking-[0.35em] uppercase font-light mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Fall / Winter 2026
        </motion.p>
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase text-white/90 leading-[0.9] tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
        >
          Decon<br />structed
        </h1>
        <motion.p
          className="text-white/30 text-sm md:text-base mt-4 max-w-md font-light leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          Raw edges, exposed seams, and the beauty of the unfinished. Denim reimagined through the lens of urban decay.
        </motion.p>
        <motion.div
          className="mt-6 flex gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border border-white/20 text-white/60 text-xs tracking-[0.3em] uppercase hover:bg-white/10 hover:text-white/80 hover:border-white/40 transition-all duration-500"
          >
            Explore Collection
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="w-[1px] h-10 bg-white/20"
          animate={{ height: [10, 40, 10], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
