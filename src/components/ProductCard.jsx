import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { categoryLabel } from '../services/products'
import SmartImage from './SmartImage'
import { cn, money } from '../lib/utils'

/* Product card. Grey soft card; a heart and a round + button (Cadence storefront). When the product is in the cart the card
   turns black, like the "On" card in the smart-home reference, and shows how many are in. Every word and number comes
   from the product prop. */
export default function ProductCard({ product }) {
  const { title, price, category, image, rating, onSale } = product
  const { cart, addToCart } = useCart()
  const qty = cart.find((i) => i.id === product.id)?.qty ?? 0
  const to = `/product/${product.id}`
  const [saved, setSaved] = useState(false)
  const [flash, setFlash] = useState(false)
  const timer = useRef(null)
  const inCart = qty > 0

  useEffect(() => () => clearTimeout(timer.current), [])

  // One timer per card: clicking again restarts the "added" tick instead of stacking timers.
  const add = () => {
    addToCart(product)
    setFlash(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFlash(false), 900)
  }

  return (
    <article className={cn('group flex flex-col rounded-[1.75rem] p-3 transition-colors duration-300', inCart ? 'bg-ink text-white' : 'bg-card')}>
      <div className="relative aspect-[1/1.02] overflow-hidden rounded-[1.25rem] bg-tile">
        <Link to={to} className="block size-full" aria-label={`View ${title}`} tabIndex={-1}>
          <SmartImage src={image} alt="" className={cn('size-full transition-transform duration-500 group-hover:scale-[1.03]', product.cutout ? 'object-contain p-5' : 'object-cover')} />
        </Link>
        {onSale && <span className="absolute left-2.5 top-2.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">On sale</span>}
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
          className="absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-full bg-surface/90 text-ink transition-colors hover:bg-surface"
        >
          <Heart className={cn('size-4', saved && 'fill-accent text-accent')} strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-base font-medium leading-snug"><Link to={to} className="hover:underline">{title}</Link></h3>
          <span className={cn('mt-0.5 inline-flex shrink-0 items-center gap-1 text-xs tabular-nums', inCart ? 'text-white/70' : 'text-muted')} aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
            <Star className="size-3 fill-current" aria-hidden="true" />
            {rating.toFixed(1)}
          </span>
        </div>
        <p className={cn('mt-0.5 text-sm', inCart ? 'text-white/60' : 'text-muted')}>{categoryLabel(category)}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-xl font-medium tabular-nums tracking-tight">{money(price)}</p>
            {inCart && <p className="mt-0.5 text-xs text-white/70">{qty} in cart</p>}
          </div>
          <span role="status" className="sr-only">{flash ? `${title} added to cart. ${qty} in cart.` : ''}</span>
          <button
            type="button"
            onClick={add}
            aria-label={`Add ${title} to cart`}
            className={cn('grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-200 active:scale-90', inCart ? 'bg-white text-ink' : 'bg-ink text-white hover:bg-black')}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={flash ? 'done' : 'plus'} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.14 }} className="grid place-items-center">
                {flash ? <Check className="size-[18px]" strokeWidth={2} /> : <Plus className="size-[18px]" strokeWidth={1.75} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </article>
  )
}
