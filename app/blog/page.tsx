'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { blogPosts } from '@/data/products'

export default function BlogPage() {
  return (
    <>
      <div className="h-16 md:h-20" />
      <section className="py-16 md:py-24 bg-brand-black min-h-screen">
        <Container>
          <SectionHeading label="Journal" title="The Underground" description="Stories, ideas, and dispatches from the UNDRGROUND world." />

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/5">
                    <motion.img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center gap-3 text-white/20 text-[10px] tracking-[0.2em] uppercase font-light">
                      <span>{post.category}</span>
                      <span>&#183;</span>
                      <span>{post.publishedAt}</span>
                    </div>
                    <h3 className="text-white/70 group-hover:text-white text-sm md:text-base mt-1.5 tracking-wide font-light transition-colors">{post.title}</h3>
                    <p className="text-white/25 text-xs mt-1.5 leading-relaxed font-light">{post.excerpt}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
