import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="about" className="mt-16 px-4 pb-6 sm:px-8 lg:px-12">
      <div className="grid gap-10 rounded-[2rem] bg-card p-8 text-ink sm:p-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2" aria-label="OmniStore home">
            <span className="grid size-8 place-items-center rounded-lg bg-accent text-sm font-semibold text-white">O</span>
            <span className="text-xl font-semibold tracking-tight">OmniStore<span className="text-accent">.</span></span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">One store for considered everyday products.</p>
        </div>
        <nav aria-label="Shop">
          <h4 className="mb-3 text-sm text-muted">Shop</h4>
          <ul className="space-y-1 text-sm">
            <li><Link className="inline-block py-1 transition-colors hover:text-muted" to="/#featured">Featured</Link></li>
            <li><Link className="inline-block py-1 transition-colors hover:text-muted" to="/#categories">Categories</Link></li>
            <li><Link className="inline-block py-1 transition-colors hover:text-muted" to="/#products">All products</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h4 className="mb-3 text-sm text-muted">Support</h4>
          <ul className="space-y-1 text-sm">
            <li><a className="inline-block py-1 transition-colors hover:text-muted" href="mailto:support@omnistore.example">Contact us</a></li>
            <li><a className="inline-block py-1 transition-colors hover:text-muted" href="#top">Shipping and returns</a></li>
            <li><a className="inline-block py-1 transition-colors hover:text-muted" href="#top">FAQ</a></li>
          </ul>
        </nav>
      </div>
      <p className="px-2 pt-5 text-xs text-muted">&copy; {new Date().getFullYear()} OmniStore. A SkillMe internship project.</p>
    </footer>
  )
}
