'use client'
import { useState, useMemo } from 'react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductGrid from '@/components/shop/ProductGrid'
import ProductFilters from '@/components/shop/ProductFilters'
import { products, categories } from '@/data/products'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    let result = [...products]

    if (selectedCategory) {
      result = result.filter(p => p.categorySlug === selectedCategory)
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    switch (sortBy) {
      case 'newest': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      default: result = result.filter(p => p.featured).concat(result.filter(p => !p.featured))
    }

    return result
  }, [selectedCategory, sortBy, priceRange, searchQuery])

  return (
    <>
      <div className="h-16 md:h-20" /> {/* spacer for fixed header */}
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <SectionHeading label="Shop" title="All Products" description={`${filtered.length} pieces`} />

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Sidebar filters */}
            <aside className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                {/* Search */}
                <div className="mb-8">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-white/5 border border-white/10 text-white/60 text-xs tracking-wider px-4 py-2.5 focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/15 font-light"
                  />
                </div>
                <ProductFilters
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  priceRange={priceRange}
                  onPriceChange={setPriceRange}
                />
              </div>
            </aside>

            {/* Product grid */}
            <div className="lg:col-span-3">
              <ProductGrid products={filtered} />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
