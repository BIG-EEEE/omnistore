import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { useCart } from '../context/CartContext'
import { cn, money } from '../lib/utils'

const COUPON = 'SKILLME10'

export function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Enter your full name.'
  if (!f.phone.trim()) e.phone = 'Enter your phone number.'
  else if (!/^\d{10}$/.test(f.phone.trim())) e.phone = 'Phone number must be exactly 10 digits.'
  if (!f.address.trim()) e.address = 'Enter your delivery address.'
  if (!f.pincode.trim()) e.pincode = 'Enter your pincode.'
  else if (!/^\d{6}$/.test(f.pincode.trim())) e.pincode = 'Pincode must be exactly 6 digits.'
  return e
}

function Field({ id, label, error, as: Tag = 'input', ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <Tag id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
        className={cn('w-full rounded-2xl border bg-surface px-4 text-base outline-none transition-colors focus:border-ink', Tag === 'textarea' ? 'min-h-24 py-3' : 'h-12', error ? 'border-red-600' : 'border-line')} {...rest} />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  const { cart, totalItems, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', address: '', pincode: '' })
  const [errors, setErrors] = useState({})
  const [code, setCode] = useState('')
  const [coupon, setCoupon] = useState(null) // { ok, message }

  const discount = coupon?.ok ? totalPrice * 0.1 : 0
  const orderTotal = totalPrice - discount

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
  }
  const applyCoupon = () => {
    const c = code.trim().toUpperCase()
    setCoupon(c === COUPON ? { ok: true, message: `${COUPON} applied: 10% off.` } : { ok: false, message: c ? 'That code is not valid.' : 'Enter a code first.' })
  }

  const submit = (e) => {
    e.preventDefault()
    if (cart.length === 0) return
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }
    const order = {
      number: `OS-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`,
      customer: { name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), pincode: form.pincode.trim() },
      items: cart, totalItems, subtotal: totalPrice, discount, total: orderTotal, coupon: coupon?.ok ? COUPON : null,
    }
    navigate('/order-confirmed', { state: { order }, replace: true })
    clearCart()
  }

  if (cart.length === 0) {
    return (
      <section className="px-4 py-24 text-center sm:px-8" aria-label="Checkout">
        <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-card text-muted"><ShoppingBag className="size-7" strokeWidth={1.5} /></span>
        <h1 className="text-3xl font-medium tracking-tight">Your cart is empty</h1>
        <p className="mx-auto mt-2 max-w-sm text-muted">Add something to your cart before checking out.</p>
        <Link to="/" className="mt-8 inline-grid min-h-12 place-items-center rounded-full bg-ink px-8 text-sm font-medium text-white transition hover:bg-black">Back to the store</Link>
      </section>
    )
  }

  return (
    <section className="px-4 pb-4 pt-6 sm:px-8 lg:px-12" aria-labelledby="co-title">
      <h1 id="co-title" className="mb-6 text-[clamp(2rem,4vw,3rem)] font-medium tracking-tight">Checkout</h1>
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <form onSubmit={submit} noValidate className="space-y-5 rounded-[2rem] bg-card p-6 sm:p-10" aria-label="Customer information">
          <h2 className="text-xl font-medium">Delivery details</h2>
          <Field id="name" label="Full name" autoComplete="name" value={form.name} onChange={set} error={errors.name} />
          <Field id="phone" label="Phone number" type="tel" inputMode="numeric" autoComplete="tel" placeholder="10 digits" value={form.phone} onChange={set} error={errors.phone} />
          <Field id="address" label="Address" as="textarea" autoComplete="street-address" value={form.address} onChange={set} error={errors.address} />
          <Field id="pincode" label="Pincode" inputMode="numeric" autoComplete="postal-code" placeholder="6 digits" value={form.pincode} onChange={set} error={errors.pincode} />
          <button type="submit" className="min-h-12 w-full rounded-full bg-ink text-sm font-medium text-white transition hover:bg-black active:scale-[0.99]">Place order · {money(orderTotal)}</button>
          <p className="text-center text-xs text-muted">This is a practice store. No payment is taken.</p>
        </form>

        <aside className="h-fit rounded-[2rem] bg-card p-6 sm:p-8 lg:sticky lg:top-24" aria-label="Order summary">
          <h2 className="text-xl font-medium">Order summary</h2>
          <ul className="mt-4 divide-y divide-line">
            {cart.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-3">
                <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-tile"><SmartImage src={i.image} alt="" className="size-full object-cover" /></div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium leading-snug">{i.title}</p>
                  <p className="text-sm tabular-nums text-muted">{i.qty} × {money(i.price)}</p>
                </div>
                <span className="text-sm font-medium tabular-nums">{money(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-line pt-4">
            <label htmlFor="coupon" className="mb-1.5 block text-sm font-medium">Coupon code</label>
            <div className="flex gap-2">
              <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), applyCoupon())} className="h-11 min-w-0 flex-1 rounded-2xl border border-line bg-surface px-4 text-base outline-none focus:border-ink" />
              <button type="button" onClick={applyCoupon} className="h-11 rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-black">Apply</button>
            </div>
            {coupon && <p role="status" className={cn('mt-1.5 text-sm', coupon.ok ? 'text-green-800' : 'text-red-700')}>{coupon.message}</p>}
          </div>

          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Items</dt><dd className="tabular-nums">{totalItems}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{money(totalPrice)}</dd></div>
            {discount > 0 && <div className="flex justify-between"><dt className="text-muted">Discount (10%)</dt><dd className="tabular-nums">−{money(discount)}</dd></div>}
            <div className="flex items-baseline justify-between border-t border-line pt-3"><dt className="font-medium">Order total</dt><dd className="text-2xl font-medium tabular-nums">{money(orderTotal)}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
