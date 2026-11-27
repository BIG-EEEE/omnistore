import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Sheet, SheetBody, SheetContent, SheetFooter, SheetHeader, SheetTitle } from './ui/sheet'
import AnimatedNumber from './ui/animated-number'
import SmartImage from './SmartImage'
import { money } from '../lib/utils'

/* The cart drawer (EasyUI "Sheet"): swipe or drag it away, Escape closes it, focus stays inside while it is open.
   State lives in App; this only shows it and reports changes. */
export default function CartSheet({ open, onOpenChange, cart, onInc, onDec, onRemove }) {
  const count = cart.reduce((n, i) => n + i.qty, 0)
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <p className="text-sm text-muted">{count === 0 ? 'Nothing here yet' : `${count} ${count === 1 ? 'item' : 'items'}`}</p>
        </SheetHeader>

        <SheetBody>
          {cart.length === 0 ? (
            <div className="grid h-full place-items-center py-16 text-center">
              <div>
                <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-card text-muted">
                  <ShoppingBag className="size-7" strokeWidth={1.5} />
                </span>
                <p className="text-lg font-medium">Your cart is empty</p>
                <p className="mx-auto mt-1 max-w-[16rem] text-sm text-muted">Add something you like and it will show up here.</p>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-tile">
                    <SmartImage src={item.image} alt={item.title} className="size-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-sm font-semibold leading-snug">{item.title}</p>
                      <button type="button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.title}`} className="-mr-2 -mt-1 grid size-9 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-tile hover:text-ink">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-line">
                        <button type="button" onClick={() => onDec(item.id)} aria-label={`One less ${item.title}`} className="grid size-9 place-items-center rounded-l-full transition hover:bg-tile active:scale-95">
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold tabular-nums">{item.qty}</span>
                        <button type="button" onClick={() => onInc(item.id)} aria-label={`One more ${item.title}`} className="grid size-9 place-items-center rounded-r-full transition hover:bg-tile active:scale-95">
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-medium tabular-nums">{money(item.price * item.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SheetBody>

        <SheetFooter className="space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted">Subtotal</span>
            <AnimatedNumber value={total} decimals={2} prefix="$" className="text-2xl font-medium" />
          </div>
          <button type="button" disabled={cart.length === 0} className="min-h-12 w-full rounded-xl bg-ink text-sm font-medium text-white transition hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50">
            Checkout
          </button>
          <p className="text-center text-xs text-muted">Checkout arrives in Week 4. This is a practice store.</p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
