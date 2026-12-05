import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import AnimatedNumber from './ui/animated-number'
import ExpandableSearch from './ui/expandable-search'

const links = [
  { label: 'Shop', href: '/#featured' },
  { label: 'Categories', href: '/#categories' },
  { label: 'New arrivals', href: '/#products' },
  { label: 'Clothing', href: '/#clothing' },
  { label: 'About', href: '/#about' },
]

/* Navigation as in the Skot reference: menu and search on the left, the logo in the middle, a contact pill and a cart pill
   with a black bag circle on the right. The search is EasyUI's Expandable Search and filters the products as you type. */
export default function Header({ query, onQuery }) {
  const { totalItems: cartCount, openCart: onOpenCart } = useCart()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  // Searching from another page takes you back to the products so the results are visible.
  const search = (v) => {
    onQuery(v)
    if (pathname !== '/' && v.trim()) navigate('/#products')
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-[45] bg-canvas px-4 py-3 sm:px-8 lg:px-12">
      <nav className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4" aria-label="Primary">
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white min-[1440px]:hidden">
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
          <ExpandableSearch value={query} onChange={search} placeholder="Search" className="hidden w-44 shrink-0 md:flex" />
          <ul className="hidden items-center gap-6 whitespace-nowrap pl-2 text-sm text-ink min-[1440px]:flex">
            {links.map((l) => (
              <li key={l.label}>
                <Link to={l.href} className="py-2 transition-colors hover:text-muted">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/" className="flex items-center gap-2" aria-label="OmniStore home">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-sm font-semibold text-white">O</span>
          <span className="text-xl font-semibold tracking-tight">OmniStore<span className="text-accent">.</span></span>
        </Link>

        <div className="flex items-center justify-end gap-2">
          <a href="mailto:support@omnistore.example" className="hidden h-11 items-center rounded-full bg-surface px-5 text-sm transition-colors hover:bg-white lg:inline-flex">Contact us</a>
          <a href="tel:+10000000000" aria-label="Call us" className="hidden size-11 place-items-center rounded-full bg-surface transition-colors hover:bg-white lg:grid">
            <Phone className="size-4" strokeWidth={1.75} />
          </a>
          <button type="button" onClick={onOpenCart} aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`} className="flex h-11 items-center gap-3 rounded-full bg-surface pl-5 pr-1 text-sm transition-colors hover:bg-white active:scale-[0.98]">
            <span className="hidden sm:inline">Cart</span>
            <AnimatedNumber value={cartCount} className="text-sm font-medium" />
            <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
              <ShoppingBag className="size-4" strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </nav>

      <div className="mt-3 md:hidden">
        <ExpandableSearch value={query} onChange={search} className="w-full" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }} className="mt-3 rounded-3xl bg-surface p-2 min-[1440px]:hidden">
            {links.map((l) => (
              <li key={l.label}>
                <Link to={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-2xl px-4 text-base transition-colors hover:bg-canvas">{l.label}</Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
