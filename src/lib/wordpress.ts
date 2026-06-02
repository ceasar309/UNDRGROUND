const WP_API = process.env.NEXT_PUBLIC_WP_API_URL || ''

export async function fetchWP<T>(endpoint: string, options?: RequestInit): Promise<T> {
  if (!WP_API) return [] as T
  try {
    const res = await fetch(`${WP_API}/${endpoint}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options?.headers },
      next: { revalidate: 60 },
    })
    if (!res.ok) throw new Error(`WP API error: ${res.status}`)
    return res.json()
  } catch {
    console.warn('WordPress API unavailable, using demo data')
    return [] as T
  }
}

export async function getPosts(params?: Record<string, string>) {
  const query = params ? '?' + new URLSearchParams(params) : ''
  return fetchWP<any[]>(`posts${query}`)
}

export async function getPost(slug: string) {
  const posts = await fetchWP<any[]>(`posts?slug=${slug}`)
  return posts?.[0] || null
}

export async function getPages() {
  return fetchWP<any[]>('pages')
}

export async function getMedia(id: number) {
  return fetchWP<any>(`media/${id}`)
}

export async function getCategories() {
  return fetchWP<any[]>('categories')
}
