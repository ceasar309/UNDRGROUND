'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { Category } from '@/types'

interface FiltersProps {
  categories: Category[]
  selectedCategory: string
  onCategoryChange: (slug: string) => void
  sortBy: string
  onSortChange: (val: string) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  priceRange,
  onPriceChange,
}: FiltersProps) {
  return (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h4 className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3 font-light">Category</h4>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange('')}
            className={cn(
              'block text-xs tracking-wider transition-colors font-light',
              !selectedCategory ? 'text-white/70' : 'text-white/25 hover:text-white/50'
            )}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => onCategoryChange(cat.slug)}
              className={cn(
                'block text-xs tracking-wider transition-colors font-light',
                selectedCategory === cat.slug ? 'text-white/70' : 'text-white/25 hover:text-white/50'
              )}
            >
              {cat.name}
              <span className="text-white/15 ml-1.5">({cat.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h4 className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3 font-light">Sort By</h4>
        <select
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 text-white/60 text-xs tracking-wider px-3 py-2.5 focus:outline-none focus:border-white/30 transition-colors font-light"
        >
          <option value="featured">Featured</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Price range */}
      <div>
        <h4 className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3 font-light">Price Range</h4>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={priceRange[0]}
            onChange={e => onPriceChange([Number(e.target.value), priceRange[1]])}
            className="w-full bg-white/5 border border-white/10 text-white/60 text-xs px-3 py-2 focus:outline-none focus:border-white/30 transition-colors font-light"
            placeholder="Min"
          />
          <span className="text-white/20">—</span>
          <input
            type="number"
            value={priceRange[1]}
            onChange={e => onPriceChange([priceRange[0], Number(e.target.value)])}
            className="w-full bg-white/5 border border-white/10 text-white/60 text-xs px-3 py-2 focus:outline-none focus:border-white/30 transition-colors font-light"
            placeholder="Max"
          />
        </div>
      </div>
    </div>
  )
}
