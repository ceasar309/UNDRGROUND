import type { Product, Collection, BlogPost, Category } from '@/types'

export const categories: Category[] = [
  { id: '1', slug: 'outerwear', name: 'Outerwear', count: 8 },
  { id: '2', slug: 'tops', name: 'Tops', count: 12 },
  { id: '3', slug: 'bottoms', name: 'Bottoms', count: 10 },
  { id: '4', slug: 'denim', name: 'Denim', count: 6 },
  { id: '5', slug: 'knitwear', name: 'Knitwear', count: 5 },
  { id: '6', slug: 'accessories', name: 'Accessories', count: 9 },
]

export const products: Product[] = [
  {
    id: '1', slug: 'deconstructed-denim-jacket',
    name: 'Deconstructed Denim Jacket',
    price: 485,
    comparePrice: 580,
    description: 'Reimagined from vintage deadstock denim. Each jacket features unique distressing, raw-edge hems, and hand-applied hardware. A meditation on imperfection — where every tear tells a story.',
    shortDescription: 'Hand-distressed deadstock denim. Raw edges. Unique hardware.',
    images: [
      'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=900&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=900&q=80',
    ],
    category: 'Outerwear', categorySlug: 'outerwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: [{ name: 'Indigo', hex: '#1a3a5c' }, { name: 'Black', hex: '#1a1a1a' }],
    tags: ['denim', 'outerwear', 'featured'], featured: true, new: false, rating: 4.8, reviewCount: 24, inStock: true, createdAt: '2026-01-15',
  },
  {
    id: '2', slug: 'combat-cargo-pant',
    name: 'Combat Cargo Pant',
    price: 320,
    description: 'Oversized cargo silhouette cut from heavy Japanese cotton twill. Multiple pocket configurations, reinforced stitching, and an adjustable waist. Urban armor for the modern frontier.',
    shortDescription: 'Heavy Japanese twill. Oversized cargo. Reinforced.',
    images: [
      'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=900&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=80',
    ],
    category: 'Bottoms', categorySlug: 'bottoms',
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Olive', hex: '#4a5d23' }, { name: 'Black', hex: '#1a1a1a' }, { name: 'Grey', hex: '#6b6b6b' }],
    tags: ['bottoms', 'cargo', 'new'], featured: true, new: true, rating: 4.6, reviewCount: 18, inStock: true, createdAt: '2026-02-01',
  },
  {
    id: '3', slug: 'signal-puffer-jacket',
    name: 'Signal Puffer Jacket',
    price: 680,
    description: 'Tech-infused puffer with reflective paneling and modular attachment system. Lightweight recycled insulation, water-resistant shell, and signal-orange interior lining.',
    shortDescription: 'Reflective tech puffer. Recycled insulation. Modular.',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=80',
      'https://images.unsplash.com/photo-1544923246-77307dd270b4?w=900&q=80',
    ],
    category: 'Outerwear', categorySlug: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Orange', hex: '#c4512c' }],
    tags: ['outerwear', 'featured', 'premium'], featured: true, new: true, rating: 4.9, reviewCount: 31, inStock: true, createdAt: '2026-01-28',
  },
  {
    id: '4', slug: 'shadow-knit-crew',
    name: 'Shadow Knit Crew',
    price: 240,
    description: 'Heavyweight knit sweater in a shadow tonal pattern. Ribbed cuffs and hem, dropped shoulders, and a relaxed fit. Cut from a custom Italian wool blend.',
    shortDescription: 'Italian wool blend. Heavyweight. Shadow tonal pattern.',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cda3a84?w=900&q=80',
    ],
    category: 'Knitwear', categorySlug: 'knitwear',
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Charcoal', hex: '#3a3a3a' }, { name: 'Cream', hex: '#f0ece4' }],
    tags: ['knitwear', 'winter'], featured: false, new: false, rating: 4.7, reviewCount: 14, inStock: true, createdAt: '2026-01-10',
  },
  {
    id: '5', slug: 'asymmetric-denim-skirt',
    name: 'Asymmetric Denim Skirt',
    price: 280,
    description: 'An asymmetric take on the classic denim skirt. Raw hemline, double-button closure, and a subtle train. Cut from 14oz Japanese selvedge denim.',
    shortDescription: 'Japanese selvedge. Asymmetric cut. Raw hem.',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=80',
      'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=900&q=80',
    ],
    category: 'Denim', categorySlug: 'denim',
    sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Vintage Blue', hex: '#2c4a6e' }],
    tags: ['denim', 'new'], featured: false, new: true, rating: 4.5, reviewCount: 9, inStock: true, createdAt: '2026-02-05',
  },
  {
    id: '6', slug: 'graphic-print-oversized-tee',
    name: 'Graphic Print Oversized Tee',
    price: 120,
    description: 'Oversized heavyweight tee with hand-drawn graphic print. Garment-dyed for a lived-in feel. Each piece has unique color variation — no two are the same.',
    shortDescription: 'Heavyweight cotton. Garment-dyed. Unique graphic.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=80',
    ],
    category: 'Tops', categorySlug: 'tops',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Off White', hex: '#f0ece4' }, { name: 'Olive', hex: '#4a5d23' }],
    tags: ['tops', 'graphic', 'essential'], featured: true, new: true, rating: 4.4, reviewCount: 42, inStock: true, createdAt: '2026-02-10',
  },
  {
    id: '7', slug: 'structured-leather-belt',
    name: 'Structured Leather Belt',
    price: 195,
    description: 'Full-grain Italian leather belt with a sculptural brushed-silver buckle. The leather develops a natural patina over time. Made in collaboration with artisans in Tuscany.',
    shortDescription: 'Italian full-grain. Brushed silver buckle. Artisan crafted.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=80',
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=900&q=80',
    ],
    category: 'Accessories', categorySlug: 'accessories',
    sizes: ['S', 'M', 'L'], colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Tan', hex: '#8a6e4b' }],
    tags: ['accessories', 'premium', 'leather'], featured: false, new: false, rating: 4.8, reviewCount: 11, inStock: true, createdAt: '2026-01-05',
  },
  {
    id: '8', slug: 'technical-tote',
    name: 'Technical Tote',
    price: 260,
    description: 'Urban tote in bonded technical fabric with magnetic closure and internal organization system. Water-resistant, lightweight, and deceptively spacious.',
    shortDescription: 'Bonded technical fabric. Magnetic closure. Water-resistant.',
    images: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900&q=80',
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=900&q=80',
    ],
    category: 'Accessories', categorySlug: 'accessories',
    sizes: ['One Size'], colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Olive', hex: '#4a5d23' }],
    tags: ['accessories', 'bag', 'technical'], featured: false, new: true, rating: 4.3, reviewCount: 7, inStock: true, createdAt: '2026-02-08',
  },
  {
    id: '9', slug: 'relaxed-tailored-trouser',
    name: 'Relaxed Tailored Trouser',
    price: 350,
    description: 'A relaxed take on the tailored trouser. Cut from wool-cashmere blend with a subtle drape. Pleated front, side pockets, and an elasticated back waist for comfort.',
    shortDescription: 'Wool-cashmere blend. Pleated front. Relaxed drape.',
    images: [
      'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=900&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=80',
    ],
    category: 'Bottoms', categorySlug: 'bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Grey', hex: '#6b6b6b' }],
    tags: ['bottoms', 'tailored', 'premium'], featured: true, new: false, rating: 4.7, reviewCount: 16, inStock: true, createdAt: '2026-01-20',
  },
  {
    id: '10', slug: 'archive-print-silk-shirt',
    name: 'Archive Print Silk Shirt',
    price: 420,
    description: 'Limited run silk shirt printed with archival pattern from the UNDRGROUND vault. Each piece numbered. Bias-cut construction with mother-of-pearl buttons.',
    shortDescription: 'Limited edition silk. Archival print. Numbered piece.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=80',
      'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=900&q=80',
    ],
    category: 'Tops', categorySlug: 'tops',
    sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Ivory', hex: '#f5f0e8' }, { name: 'Black', hex: '#1a1a1a' }],
    tags: ['tops', 'limited', 'premium', 'silk'], featured: false, new: true, rating: 4.9, reviewCount: 8, inStock: true, createdAt: '2026-02-12',
  },
]

export const collections: Collection[] = [
  {
    id: '1', slug: 'deconstructed',
    name: 'Deconstructed',
    description: 'Raw edges, exposed seams, and the beauty of the unfinished. A celebration of process over perfection.',
    image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=1200&q=80',
    products: products.filter(p => p.tags.includes('denim')),
  },
  {
    id: '2', slug: 'technical-camo',
    name: 'Technical Camo',
    description: 'Urban utility reimagined. Functional design meets street-ready silhouettes.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&q=80',
    products: products.filter(p => p.tags.includes('technical') || p.tags.includes('cargo')),
  },
  {
    id: '3', slug: 'evening-shadow',
    name: 'Evening Shadow',
    description: 'After-dark elegance. Luxurious textures and sculptural forms for the night.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&q=80',
    products: products.filter(p => p.category === 'Knitwear' || p.category === 'Tops'),
  },
]

export const featuredProducts = products.filter(p => p.featured)
export const newArrivals = products.filter(p => p.new)

export const blogPosts: BlogPost[] = [
  {
    id: '1', slug: 'the-art-of-distressing',
    title: 'The Art of Distressing: Crafting Imperfection',
    excerpt: 'How our artisans transform raw denim into one-of-a-kind pieces through hand-distressing techniques.',
    content: '',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=80',
    author: 'Marcus Chen', category: 'Craftsmanship', publishedAt: '2026-01-20', tags: ['denim', 'craft'],
  },
  {
    id: '2', slug: 'concrete-runways',
    title: 'Concrete Runways: Fashion in the Urban Landscape',
    excerpt: 'Exploring the relationship between streetwear and the architectural environment that shapes it.',
    content: '',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80',
    author: 'Ava Kowalski', category: 'Culture', publishedAt: '2026-01-25', tags: ['culture', 'urban'],
  },
  {
    id: '3', slug: 'sustainable-luxury',
    title: 'Sustainable Luxury: A New Standard',
    excerpt: 'How UNDRGROUND is rethinking production to create fashion that respects both people and the planet.',
    content: '',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80',
    author: 'Elena Voss', category: 'Sustainability', publishedAt: '2026-02-01', tags: ['sustainability', 'ethics'],
  },
]
