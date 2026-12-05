import { Link, Navigate, useLocation } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { money } from '../lib/utils'

export default function OrderConfirmation() {
  const order = useLocation().state?.order
  // Opened without placing an order (a typed URL, for instance): there is nothing to confirm.
  if (!order) return <Navigate to="/" replace />

  return (
    <section className="px-4 pb-4 pt-10 sm:px-8 lg:px-12" aria-labelledby="oc-title">
      <div className="mx-auto max-w-2xl rounded-[2rem] bg-card p-6 sm:p-10">
        <CheckCircle2 className="size-10 text-ink" strokeWidth={1.5} aria-hidden="true" />
        <h1 id="oc-title" className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium tracking-tight">Order placed</h1>
        <p className="mt-2 text-muted">Thank you, {order.customer.name}. This is a practice order, so no payment was taken.</p>
        <p className="mt-6 text-sm text-muted">Order number</p>
        <p className="text-2xl font-medium tabular-nums tracking-tight" data-testid="order-number">{order.number}</p>

        <ul className="mt-6 divide-y divide-line border-y border-line">
          {order.items.map((i) => (
            <li key={i.id} className="flex justify-between gap-4 py-3 text-sm">
              <span>{i.title} <span className="tabular-nums text-muted">× {i.qty}</span></span>
              <span className="tabular-nums">{money(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{money(order.subtotal)}</dd></div>
          {order.discount > 0 && <div className="flex justify-between"><dt className="text-muted">Discount ({order.coupon})</dt><dd className="tabular-nums">−{money(order.discount)}</dd></div>}
          <div className="flex items-baseline justify-between"><dt className="font-medium">Order total</dt><dd className="text-xl font-medium tabular-nums">{money(order.total)}</dd></div>
        </dl>
        <p className="mt-6 text-sm text-muted">Delivering to {order.customer.address}, {order.customer.pincode}. We have your number as {order.customer.phone}.</p>
        <Link to="/" className="mt-8 inline-grid min-h-12 place-items-center rounded-full bg-ink px-8 text-sm font-medium text-white transition hover:bg-black">Back to the store</Link>
      </div>
    </section>
  )
}
