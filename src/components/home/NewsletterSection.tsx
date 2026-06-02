'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="py-24 md:py-32 bg-brand-softblack border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="max-w-2xl mx-auto text-center">
          <SectionHeading
            align="center"
            label="Stay Connected"
            title="The Underground"
            description="Be the first to know about new drops, exclusive access, and editorial content."
          />

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {subscribed ? (
              <motion.p
                className="text-white/50 text-sm font-light"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                Thank you. You're now part of the underground.
              </motion.p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-5 py-3 bg-white/5 border border-white/10 text-white/70 text-xs tracking-wider placeholder:text-white/15 focus:outline-none focus:border-white/30 transition-colors font-light"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-white/10 border border-white/20 text-white/60 text-xs tracking-[0.3em] uppercase hover:bg-white/20 hover:text-white/80 transition-all duration-500 font-light"
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
