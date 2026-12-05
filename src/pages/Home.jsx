import { RefreshCw } from 'lucide-react'
import Hero from '../components/Hero'
import CategorySection from '../components/CategorySection'
import ProductGrid from '../components/ProductGrid'
import ClothingSection from '../components/ClothingSection'
import featured from '../data/products'
import useAsync from '../hooks/useAsync'
import { categoryLabel, fetchProducts } from '../services/products'

function GridSkeleton() {
  return (
    <div role="status" aria-label="Loading products">
      <p className="mb-4 text-sm text-muted">Loading products...</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="animate-pulse rounded-[1.75rem] bg-card p-3">
          <div className="aspect-[1/1.02] rounded-[1.25rem] bg-tile" />
          <div className="mt-4 h-4 w-3/4 rounded bg-tile" />
          <div className="mt-2 h-3 w-1/3 rounded bg-tile" />
          <div className="mt-6 h-6 w-1/4 rounded bg-tile" />
        </div>
      ))}
      </div>
    </div>
  )
}

export function ErrorPanel({ message, onRetry, title = 'We could not load the products' }) {
  return (
    <div role="alert" className="rounded-[2rem] bg-card px-6 py-16 text-center">
      <p className="text-lg font-medium">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-muted">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition hover:bg-black active:scale-[0.98]">
          <RefreshCw className="size-4" aria-hidden="true" /> Try again
        </button>
      )}
    </div>
  )
}

export default function Home({ query, onQuery, active, onCategory }) {
  const { data: products, loading, error, reload } = useAsync(fetchProducts, 'list')
  const list = products ?? []
  const categories = ['All', ...new Set(list.map((p) => p.category))]
  // If the chosen category is not in this list of products, fall back to All.
  const category = categories.includes(active) ? active : 'All'

  // The category chips and the search work together.
  const text = query.trim().toLowerCase()
  const visible = list.filter((p) => (category === 'All' || p.category === category) && (text === '' || p.title.toLowerCase().includes(text)))

  // The "Clear search" button disappears when clicked, so hand focus back to the visible search field.
  const clearSearch = () => {
    onQuery('')
    ;[...document.querySelectorAll('input[type="search"]')].find((el) => el.offsetParent)?.focus()
  }

  return (
    <>
      <Hero products={featured} />
      {!error && (loading || list.length > 0) && (
        loading && !products ? (
          <section id="categories" className="px-4 pt-10 sm:px-8 lg:px-12" aria-hidden="true"><div className="h-32" /></section>
        ) : (
          <CategorySection categories={categories} products={list} active={category} onSelect={onCategory} />
        )
      )}

      <section id="products" className="px-4 pb-4 pt-12 sm:px-8 lg:px-12" aria-label="Products">
        <div className="mb-5 flex items-baseline gap-3">
          <h2 className="text-2xl font-medium tracking-tight">{text ? `Results for "${query.trim()}"` : category === 'All' ? 'All products' : categoryLabel(category)}</h2>
          {products && <span className="text-sm tabular-nums text-muted">{visible.length}</span>}
        </div>
        {loading && !products ? <GridSkeleton /> : error ? <ErrorPanel message={error} onRetry={reload} /> : <ProductGrid products={visible} query={query.trim()} category={category} onClearSearch={clearSearch} />}
      </section>
      <ClothingSection />
    </>
  )
}
