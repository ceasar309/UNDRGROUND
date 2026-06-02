import { cn } from '@/lib/utils'

export default function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-14', className)}>
      {children}
    </div>
  )
}
