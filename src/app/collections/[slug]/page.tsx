'use client'
import { useParams } from 'next/navigation'
import Container from '@/components/ui/Container'
import ProductGrid from '@/components/shop/ProductGrid'
import { collections } from '@/data/products'

export default function CollectionDetailPage() {
  const params = useParams()
  const collection = collections.find(c => c.slug === params.slug)

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-black">
        <p className="text-white/20 text-xs tracking-[0.2em] uppercase">Collection not found</p>
      </div>
    )
  }

  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <div className="relative aspect-[2/1] md:aspect-[3/1] overflow-hidden rounded-2xl mb-12 md:mb-16">
            <img src={collection.image} alt={collection.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/30 flex flex-col justify-end p-6 md:p-10">
              <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-light">Collection</span>
              <h1 className="text-3xl md:text-6xl font-black uppercase text-white/85 mt-1" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
                {collection.name}
              </h1>
              <p className="text-white/30 text-sm mt-2 max-w-xl font-light">{collection.description}</p>
            </div>
          </div>
          <ProductGrid products={collection.products} />
        </Container>
      </section>
    </>
  )
}
