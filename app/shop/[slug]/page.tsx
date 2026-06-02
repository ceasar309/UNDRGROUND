'use client'
import { useParams } from 'next/navigation'
import Container from '@/components/ui/Container'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import RelatedProducts from '@/components/product/RelatedProducts'
import { products } from '@/data/products'

export default function ProductPage() {
  const params = useParams()
  const product = products.find(p => p.slug === params.slug)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-black">
        <p className="text-white/20 text-xs tracking-[0.2em] uppercase">Product not found</p>
      </div>
    )
  }

  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-12 md:py-20 bg-brand-black min-h-screen">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <ProductGallery images={product.images} />
            <ProductInfo product={product} />
          </div>
          <RelatedProducts products={products} currentId={product.id} />
        </Container>
      </section>
    </>
  )
}
