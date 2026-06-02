'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FilmGrain from '../effects/FilmGrain'
import Vignette from '../effects/Vignette'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(interval); return 100 }
        return Math.min(prev + Math.random() * 2.5 + 0.5, 100)
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const t1 = setTimeout(() => setFadeOut(true), 300)
      const t2 = setTimeout(onComplete, 1900)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    }
  }, [progress, onComplete])

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          className="fixed inset-0 z-[100] bg-brand-softblack flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#141414] via-[#1d1d1d] to-[#0a0a0a]" />
          <FilmGrain opacity={0.05} />
          <Vignette />

          <motion.h1
            className="text-5xl md:text-8xl font-black tracking-[0.12em] uppercase text-white/85 z-10"
            style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            UNDRGROUND
          </motion.h1>
          <motion.p
            className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-white/35 mt-2 z-10 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Fall / Winter 2026
          </motion.p>

          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[60%] max-w-[400px] z-10"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-white/20 text-[9px] tracking-[0.3em] uppercase font-light">Loading</span>
              <div className="flex-1 h-[1.5px] bg-white/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-white/60 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.15, ease: 'linear' }}
                />
              </div>
              <span className="text-white/40 text-[11px] font-mono tracking-wider min-w-[2.5rem] text-right tabular-nums">
                {Math.round(progress)}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
