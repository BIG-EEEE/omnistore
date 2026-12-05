import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import CartSheet from './components/CartSheet'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import NotFound from './pages/NotFound'

// New page: back to the top. Link with a #hash: scroll to that section once the page has drawn it.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function App() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('All')

  return (
    <div id="top">
      <ScrollManager />
      <Header query={query} onQuery={setQuery} />
      <main>
        <Routes>
          <Route path="/" element={<Home query={query} onQuery={setQuery} active={active} onCategory={setActive} />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmed" element={<OrderConfirmation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartSheet />
    </div>
  )
}
