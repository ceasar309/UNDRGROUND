'use client'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Container from '@/components/ui/Container'
import { blogPosts } from '@/data/products'

export default function BlogPostPage() {
  const params = useParams()
  const post = blogPosts.find(p => p.slug === params.slug)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-black">
        <p className="text-white/20 text-xs tracking-[0.2em] uppercase">Article not found</p>
      </div>
    )
  }

  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <Link href="/blog" className="inline-block text-white/20 hover:text-white/50 text-[10px] tracking-[0.3em] uppercase transition-colors mb-8 font-light">&larr; Back to Journal</Link>
          <article className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 text-white/20 text-[10px] tracking-[0.2em] uppercase mb-4 font-light">
              <span>{post.category}</span>
              <span>&#183;</span>
              <span>{post.publishedAt}</span>
              <span>&#183;</span>
              <span>{post.author}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black uppercase text-white/85 tracking-[-0.02em]" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
              {post.title}
            </h1>
            <div className="mt-8 aspect-[2/1] overflow-hidden rounded-xl">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="mt-8 text-white/30 text-sm leading-relaxed space-y-4 font-light">
              <p>{post.excerpt}</p>
              <p>This is a sample article from the UNDRGROUND Journal. In production, this content would be managed through WordPress and dynamically rendered with full editorial formatting, images, and rich media.</p>
              <p>The WordPress integration layer is already set up in the project. Connect your WordPress instance via the .env.local configuration to start publishing content directly from your admin dashboard.</p>
            </div>
          </article>
        </Container>
      </section>
    </>
  )
}
