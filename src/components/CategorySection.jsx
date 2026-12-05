import SmartImage from './SmartImage'
import { categoryLabel } from '../services/products'
import { cn } from '../lib/utils'

/* "Shop by category" as on the Cadence storefront: a round thumbnail and a label per category. The thumbnail is
   the first product of that category, so nothing here is typed in. It also works as the product filter. */
export default function CategorySection({ categories, products, active, onSelect }) {
  const thumbFor = (c) => (c === 'All' ? products[0] : products.find((p) => p.category === c))?.image

  return (
    <section id="categories" className="px-4 pt-10 sm:px-8 lg:px-12">
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="text-2xl font-medium tracking-tight">Shop by category</h2>
      </div>
      <div className="no-scrollbar -mx-4 flex gap-6 overflow-x-auto px-4 pb-1 sm:mx-0 sm:gap-8 sm:px-0" role="group" aria-label="Filter products by category">
        {categories.map((c) => {
          const isActive = c === active
          return (
            <button key={c} type="button" aria-pressed={isActive} onClick={() => onSelect(c)} className="group flex w-20 shrink-0 flex-col items-center gap-2.5 text-center sm:w-24">
              <span className={cn('size-20 overflow-hidden rounded-full bg-tile ring-2 ring-offset-4 ring-offset-canvas transition-shadow duration-200 sm:size-24', isActive ? 'ring-ink' : 'ring-transparent group-hover:ring-line')}>
                <SmartImage src={thumbFor(c)} alt="" className="size-full object-cover" />
              </span>
              <span className={cn('text-sm leading-tight', isActive ? 'font-medium text-ink' : 'text-muted')}>{categoryLabel(c)}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
