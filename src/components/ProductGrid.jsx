import ProductCard from './ProductCard'

export default function ProductGrid({ products, onAdd, cartQty = {}, query = '' }) {
  if (products.length === 0) {
    return (
      <p className="rounded-[2rem] bg-card py-16 text-center text-muted">
        {query ? `No products found for "${query}".` : 'No products found.'}
      </p>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} qty={cartQty[p.id] ?? 0} />
      ))}
    </div>
  )
}
