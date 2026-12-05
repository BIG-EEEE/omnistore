import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Minus, Plus, Star } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import ProductCard from '../components/ProductCard'
import { ErrorPanel } from './Home'
import NotFound from './NotFound'
import { useCart } from '../context/CartContext'
import useAsync from '../hooks/useAsync'
import { categoryLabel, fetchProduct, fetchProducts } from '../services/products'
import { cn, money } from '../lib/utils'

function Skeleton() {
  return (
    <div role="status" aria-label="Loading product" className="grid animate-pulse gap-6 lg:grid-cols-2">
      <div className="aspect-square rounded-[2rem] bg-card" />
      <div className="space-y-4 py-4"><div className="h-5 w-1/4 rounded bg-card" /><div className="h-10 w-3/4 rounded bg-card" /><div className="h-8 w-1/5 rounded bg-card" /><div className="h-24 rounded bg-card" /></div>
      <p className="text-sm text-muted lg:col-span-2">Loading product...</p>
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cart, addToCart, updateQuantity } = useCart()
  const { data: product, loading, error, reload } = useAsync((signal) => fetchProduct(id, signal), id)
  const { data: all } = useAsync(fetchProducts, 'list')
  const [shot, setShot] = useState(0)
  const [flash, setFlash] = useState(false)

  // Back goes to the page you came from; opened directly (no history), it goes to the store.
  const back = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'))

  if (error === 'not-found') return <NotFound />
  const inCart = product ? cart.find((i) => i.id === product.id) : null
  const images = product?.images ?? []
  // Recommendations: the same category first, then anything else, never the product being viewed.
  const others = product && all ? all.filter((p) => p.id !== product.id) : []
  const recommended = [...others.filter((p) => p.category === product?.category), ...others.filter((p) => p.category !== product?.category)].slice(0, 4)

  const add = () => {
    addToCart(product)
    setFlash(true)
    setTimeout(() => setFlash(false), 900)
  }

  return (
    <section className="px-4 pb-4 pt-4 sm:px-8 lg:px-12" aria-label="Product details">
      <button type="button" onClick={back} className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-sm transition-colors hover:bg-white">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back
      </button>

      {loading && !product ? <Skeleton /> : error ? <ErrorPanel title="We could not load this product" message={error} onRetry={reload} /> : (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div>
            <div className="aspect-square overflow-hidden rounded-[2rem] bg-tile">
              <SmartImage key={images[shot]} src={images[shot]} alt={product.title} className="size-full object-contain" />
            </div>
            {images.length > 1 && (
              <ul className="no-scrollbar mt-3 flex gap-2 overflow-x-auto" aria-label="Product images">
                {images.map((src, i) => (
                  <li key={src}>
                    <button type="button" onClick={() => setShot(i)} aria-label={`Show image ${i + 1}`} aria-current={i === shot} className={cn('size-20 overflow-hidden rounded-2xl bg-tile ring-2 ring-offset-2 ring-offset-canvas transition-shadow', i === shot ? 'ring-ink' : 'ring-transparent hover:ring-line')}>
                      <SmartImage src={src} alt="" className="size-full object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col rounded-[2rem] bg-card p-6 sm:p-10">
            <Link to="/#products" className="text-sm text-muted hover:text-ink">{categoryLabel(product.category)}</Link>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-tight">{product.title}</h1>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm tabular-nums text-muted" aria-label={`Rated ${product.rating.toFixed(1)} out of 5`}>
              <Star className="size-4 fill-ink text-ink" aria-hidden="true" /> {product.rating.toFixed(1)}
              {product.brand && <span> · {product.brand}</span>}
            </p>
            <p className="mt-6 text-3xl font-medium tabular-nums tracking-tight">{money(product.price)}</p>
            <p className="mt-6 max-w-prose leading-relaxed text-ink/80">{product.description}</p>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
              <button type="button" onClick={add} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-8 text-sm font-medium text-white transition hover:bg-black active:scale-[0.98] sm:flex-none">
                {flash ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />} {flash ? 'Added' : 'Add to cart'}
              </button>
              {inCart && (
                <div className="inline-flex items-center rounded-full border border-line bg-surface">
                  <button type="button" onClick={() => updateQuantity(product.id, inCart.qty - 1)} aria-label={`One less ${product.title}`} className="grid size-11 place-items-center rounded-l-full hover:bg-tile"><Minus className="size-4" /></button>
                  <span className="min-w-14 text-center text-sm font-medium tabular-nums">{inCart.qty} in cart</span>
                  <button type="button" onClick={() => updateQuantity(product.id, inCart.qty + 1)} aria-label={`One more ${product.title}`} className="grid size-11 place-items-center rounded-r-full hover:bg-tile"><Plus className="size-4" /></button>
                </div>
              )}
              <span role="status" className="sr-only">{flash ? `${product.title} added to cart.` : ''}</span>
            </div>
          </div>
        </div>
      )}

      {product && !error && recommended.length > 0 && (
        <div className="mt-12" aria-labelledby="rec-title" role="region">
          <h2 id="rec-title" className="mb-5 text-2xl font-medium tracking-tight">You may also like</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {recommended.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </section>
  )
}
