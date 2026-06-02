import type { Metadata } from 'next'

const siteName = 'UNDRGROUND'
const siteDescription = 'Underground luxury streetwear. Fall/Winter 2026 collection. Premium fashion for the uncompromising.'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export function createMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    title: {
      default: `${siteName} — Luxury Streetwear`,
      template: `%s | ${siteName}`,
    },
    description: siteDescription,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteUrl,
      siteName,
      title: `${siteName} — Luxury Streetwear`,
      description: siteDescription,
      images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteName} — Luxury Streetwear`,
      description: siteDescription,
      images: [`${siteUrl}/og.jpg`],
    },
    robots: { index: true, follow: true },
    metadataBase: new URL(siteUrl),
    ...overrides,
  }
}

export function createProductMetadata(product: {
  name: string
  description: string
  images: string[]
  price: number
}): Metadata {
  return {
    title: `${product.name} — ${siteName}`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} — ${siteName}`,
      description: product.description.slice(0, 160),
      images: product.images.slice(0, 1).map(url => ({ url })),
      url: `${siteUrl}/shop/${product.name.toLowerCase().replace(/\s+/g, '-')}`,
    },
  }
}
