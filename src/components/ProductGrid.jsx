import ProductCard from './ProductCard'
import { categoryLabel } from '../services/products'

export default function ProductGrid({ products, query = '', category = 'All', onClearSearch }) {
  if (products.length === 0) {
    const where = category === 'All' ? '' : ` in ${categoryLabel(category)}`
    return (
      <div role="status" className="rounded-[2rem] bg-card px-6 py-16 text-center">
        <p className="text-muted">{query ? `No products found for "${query}"${where}.` : `No products found${where}.`}</p>
        {query && onClearSearch && (
          <button type="button" onClick={onClearSearch} className="mt-4 min-h-11 rounded-full bg-ink px-6 text-sm font-medium text-white transition hover:bg-black active:scale-[0.98]">
            Clear search
          </button>
        )}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
