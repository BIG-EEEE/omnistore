import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="px-4 py-24 text-center sm:px-8" aria-labelledby="nf-title">
      <p className="text-sm tabular-nums text-muted">404</p>
      <h1 id="nf-title" className="mt-2 text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-none tracking-tight">Page not found</h1>
      <p className="mx-auto mt-4 max-w-sm text-muted">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="mt-8 inline-grid min-h-12 place-items-center rounded-full bg-ink px-8 text-sm font-medium text-white transition hover:bg-black active:scale-[0.98]">Back to the store</Link>
    </section>
  )
}
