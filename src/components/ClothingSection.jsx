import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import ClothingRailHero from './ui/product-rail-gallery'
import clothing from '../data/clothing'
import { useCart } from '../context/CartContext'
import { money } from '../lib/utils'

// The add button inside the lifted piece. It uses the same cart as the product grid.
function AddClothing({ item }) {
  const { cart, addToCart } = useCart()
  const [done, setDone] = useState(false)
  const qty = cart.find((i) => i.id === item.id)?.qty ?? 0
  const add = () => {
    addToCart({ id: item.id, title: item.name, price: item.price, image: item.image })
    setDone(true)
    setTimeout(() => setDone(false), 900)
  }
  return (
    <div className="flex flex-col items-center gap-2 md:items-start">
      <button type="button" onClick={add} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-white transition hover:bg-black active:scale-[0.98]">
        {done ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
        {done ? 'Added' : `Add to cart · ${money(item.price)}`}
      </button>
      {qty > 0 && <p className="text-xs text-muted-foreground" role="status">{qty} in cart</p>}
    </div>
  )
}

/* The clothing line: a rail you can brush, slide and lift pieces from (ui/product-rail-gallery, a ported 21st.dev component).
   The photos already include a hanger, so the component's own hanger is switched off. Lifting a piece shows an add-to-cart button. */
export default function ClothingSection() {
  return (
    <section id="clothing" className="px-4 pt-16 sm:px-8 lg:px-12" aria-label="Clothing line">
      <ClothingRailHero
        items={clothing}
        hanger="none"
        eyebrow="New season"
        heading="Clothing line"
        caption="Brush along the rail, slide a hanger, lift a piece to see the back and add it to your cart."
        autoplay
        className="rounded-[2rem]"
        renderAction={(item) => <AddClothing item={item} />}
      />
    </section>
  )
}
