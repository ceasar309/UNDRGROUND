'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import LoadingScreen from '@/components/ui/LoadingScreen'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [pageLoading, setPageLoading] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setPageLoading(true)
    const t = setTimeout(() => setPageLoading(false), 600)
    return () => clearTimeout(t)
  }, [pathname])

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

        <AnimatePresence mode="wait">
          {!loading && (
            <motion.div
              key={pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Header />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <CartDrawer />
            </motion.div>
          )}
        </AnimatePresence>
      </body>
    </html>
  )
}
