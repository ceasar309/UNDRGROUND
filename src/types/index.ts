export interface Product {
  id: string
  slug: string
  name: string
  price: number
  comparePrice?: number
  description: string
  shortDescription: string
  images: string[]
  category: string
  categorySlug: string
  sizes: string[]
  colors: { name: string; hex: string }[]
  tags: string[]
  featured: boolean
  new: boolean
  rating: number
  reviewCount: number
  inStock: boolean
  createdAt: string
}

export interface Collection {
  id: string
  slug: string
  name: string
  description: string
  image: string
  products: Product[]
}

export interface CartItem {
  product: Product
  size: string
  color: string
  quantity: number
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  category: string
  publishedAt: string
  tags: string[]
}

export interface Category {
  id: string
  slug: string
  name: string
  count: number
}
