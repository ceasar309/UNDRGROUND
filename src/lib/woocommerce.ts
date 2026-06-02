const WC_API = process.env.NEXT_PUBLIC_WOOCOMMERCE_API_URL || ''
const WC_KEY = process.env.WOOCOMMERCE_CONSUMER_KEY || ''
const WC_SECRET = process.env.WOOCOMMERCE_CONSUMER_SECRET || ''

async function fetchWC<T>(endpoint: string, options?: RequestInit): Promise<T> {
  if (!WC_API || !WC_KEY) return [] as T
  try {
    const auth = btoa(`${WC_KEY}:${WC_SECRET}`)
    const res = await fetch(`${WC_API}/${endpoint}`, {
      ...options,
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json', ...options?.headers },
      next: { revalidate: 60 },
    })
    if (!res.ok) throw new Error(`WooCommerce API error: ${res.status}`)
    return res.json()
  } catch {
    console.warn('WooCommerce API unavailable, using demo data')
    return [] as T
  }
}

export async function getProducts(params?: Record<string, string>) {
  const query = params ? '?' + new URLSearchParams(params) : ''
  return fetchWC<any[]>(`products${query}`)
}

export async function getProduct(id: number) {
  return fetchWC<any>(`products/${id}`)
}

export async function getCategoriesWC() {
  return fetchWC<any[]>('products/categories')
}

export async function createOrder(data: any) {
  return fetchWC<any>('orders', { method: 'POST', body: JSON.stringify(data) })
}
