import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategorySection from './components/CategorySection'
import ProductGrid from './components/ProductGrid'
import ClothingSection from './components/ClothingSection'
import CartSheet from './components/CartSheet'
import Footer from './components/Footer'
import products from './data/products'
import categories from './data/categories'

export default function App() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  // The category chips and the search work together; the cart is derived, never stored twice.
  const text = query.trim().toLowerCase()
  const visible = products.filter((p) => (active === 'All' || p.category === active) && (text === '' || p.title.toLowerCase().includes(text)))
  const cartCount = cart.reduce((n, i) => n + i.qty, 0)
  const cartQty = Object.fromEntries(cart.map((i) => [i.id, i.qty]))

  // The cart is always replaced with a new array, never changed in place.
  const addToCart = (product) =>
    setCart((c) =>
      c.some((i) => i.id === product.id)
        ? c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 }],
    )
  const inc = (id) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)))
  const dec = (id) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0))
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id))
  // The "Clear search" button in the empty state disappears when clicked, so hand focus back to the visible search field.
  const clearSearch = () => {
    setQuery('')
    ;[...document.querySelectorAll('input[type="search"]')].find((el) => el.offsetParent)?.focus()
  }

  return (
    <div id="top">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} query={query} onQuery={setQuery} />

      <main>
        <Hero products={products} />
        <CategorySection categories={categories} products={products} active={active} onSelect={setActive} />

        <section id="products" className="px-4 pb-4 pt-12 sm:px-8 lg:px-12" aria-label="Products">
          <div className="mb-5 flex items-baseline gap-3">
            <h2 className="text-2xl font-medium tracking-tight">{text ? `Results for "${query.trim()}"` : active === 'All' ? 'All gadgets' : active}</h2>
            <span className="text-sm tabular-nums text-muted">{visible.length}</span>
          </div>
          <ProductGrid products={visible} onAdd={addToCart} cartQty={cartQty} query={query.trim()} category={active} onClearSearch={clearSearch} />
        </section>
        <ClothingSection />
      </main>

      <Footer />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} cart={cart} onInc={inc} onDec={dec} onRemove={remove} />
    </div>
  )
}
