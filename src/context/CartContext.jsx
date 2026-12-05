import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const KEY = 'cart'

const valid = (i) => i && typeof i === 'object' && i.id != null && typeof i.title === 'string' && Number.isFinite(i.price) && Number.isInteger(i.qty) && i.qty > 0

// Reads the saved cart. Corrupted JSON, a wrong shape or a blocked localStorage all fall back to an empty cart.
function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(parsed) ? parsed.filter(valid) : []
  } catch {
    return []
  }
}

/* The one cart for the whole app. Items are { id, title, price, image, qty }. The cart is always replaced with a new
   array, never changed in place, and the count and total are derived on every render, never stored. */
export function CartProvider({ children }) {
  const [cart, setCart] = useState(load)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart))
    } catch {
      /* storage full or unavailable: the cart still works for this visit */
    }
  }, [cart])

  const addToCart = useCallback(
    (product) =>
      setCart((c) =>
        c.some((i) => i.id === product.id)
          ? c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
          : [...c, { id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 }],
      ),
    [],
  )
  const removeFromCart = useCallback((id) => setCart((c) => c.filter((i) => i.id !== id)), [])
  // Reaching zero removes the row.
  const updateQuantity = useCallback((id, qty) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0)), [])
  const clearCart = useCallback(() => setCart([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const totalItems = cart.reduce((n, i) => n + i.qty, 0)
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  const value = useMemo(
    () => ({ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, isOpen, openCart, closeCart, setIsOpen }),
    [cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, isOpen, openCart, closeCart],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
