const API = 'https://dummyjson.com/products'

/* DummyJSON names its fields differently from the OmniStore cards (thumbnail, not image). Everything the UI
   shows goes through this one function, so a card or a detail page never sees a raw API object. */
export function normalizeProduct(raw) {
  if (!raw || raw.id == null || typeof raw.title !== 'string' || typeof raw.price !== 'number') return null
  const images = Array.isArray(raw.images) ? raw.images.filter(Boolean) : []
  const image = raw.thumbnail || images[0] || ''
  return {
    id: raw.id,
    title: raw.title,
    price: raw.price,
    category: typeof raw.category === 'string' ? raw.category : 'other',
    image,
    images: images.length ? images : image ? [image] : [],
    description: raw.description ?? '',
    rating: typeof raw.rating === 'number' ? raw.rating : 0,
    brand: raw.brand ?? '',
    stock: typeof raw.stock === 'number' ? raw.stock : null,
    onSale: typeof raw.discountPercentage === 'number' && raw.discountPercentage >= 15,
  }
}

async function getJson(url, signal) {
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(res.status === 404 ? 'not-found' : `The store server answered with an error (${res.status}).`)
  return res.json()
}

export async function fetchProducts(signal) {
  const data = await getJson(`${API}?limit=30`, signal)
  const list = Array.isArray(data?.products) ? data.products.map(normalizeProduct).filter(Boolean) : []
  if (list.length === 0) throw new Error('The store sent back no usable products.')
  return list
}

export async function fetchProduct(id, signal) {
  const product = normalizeProduct(await getJson(`${API}/${encodeURIComponent(id)}`, signal))
  if (!product) throw new Error('not-found')
  return product
}

// "smartphones" -> "Smartphones", "mens-shirts" -> "Mens shirts"
export const categoryLabel = (slug) => (slug === 'All' ? 'All' : slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()))
