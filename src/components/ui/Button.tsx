'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

export default function Button({ children, variant = 'outline', size = 'md', className, onClick, type = 'button', disabled }: ButtonProps) {
  const base = 'uppercase tracking-[0.3em] font-light transition-all duration-500 inline-flex items-center justify-center'
  const variants = {
    primary: 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/20 hover:border-white/40',
    outline: 'border border-white/15 text-white/50 hover:text-white/80 hover:border-white/40',
    ghost: 'text-white/40 hover:text-white/70',
  }
  const sizes = {
    sm: 'px-5 py-2 text-[10px]',
    md: 'px-8 py-3 text-xs',
    lg: 'px-12 py-4 text-sm',
  }

  return (
    <motion.button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}
