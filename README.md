# OmniStore

A multi-category, single-store e-commerce storefront, built for the SkillMe internship (Week 1: homepage, Week 2: shopping cart and search with state). Static, no backend.

## Technologies
React 18, Vite 5, JavaScript (JSX), Tailwind CSS v4, Framer Motion, lucide-react, npm.

## Week 1 features
- Responsive header with a search pill (Ctrl/Cmd + K) that filters the products as you type, a cart pill and a mobile menu
- Hero: the Vespa Rally 200 as a cut-out breaking out of a curved panel
- "Shop by category" circles that double as the product filter
- Product grid (9 products) with wishlist heart, rating and an add-to-cart button
- Cart drawer with quantity controls, remove and a running subtotal (see Week 2 below)
- Clothing line: pieces hanging from a rail on hangers; brush along it, drag a hanger, click to lift a piece and turn it to see the back (keyboard: arrows, Home, End, Enter, Esc)
- "On sale" badge on cards whose product has `onSale: true`
- Image fallback when a source fails to load

## Week 2: shopping cart and search with state
All state lives in `App.jsx` (`useState`) and reaches the components through props. Nothing is stored twice.
- **Cart:** `const [cart, setCart] = useState([])`, each item `{ id, title, price, image, qty }`. Add, plus, minus and remove all return a new array (`map`, `filter`, spread); nothing is mutated.
- **Add to cart** on every product card. Adding the same product raises its quantity, with no duplicate row. The card shows how many are in the cart and confirms each add with a tick and a screen-reader announcement.
- **Cart drawer:** image, title, plus and minus (reaching zero removes the item), remove button, line price, empty state. Escape closes it and focus stays inside while it is open.
- **Subtotal and header count are derived** with `cart.reduce()` on every render. The header shows the total quantity (1 headphone + 2 phones = 3), not the number of rows.
- **Search:** a controlled input that filters by product title as you type, case-insensitive and by partial match. It works together with the category circles. If nothing matches, the message names the search and the category and offers a Clear search button.
- **Checkout** is a disabled placeholder. It is a later milestone, not part of Week 2.

Not part of Week 2 and not built: API data, routing, product pages, context, localStorage, checkout.

### Week 2 screenshots
Adding products: the header count updates and each card shows how many are in the cart (1 iPhone, 2 headphones = 3 items).

![Add to cart and the live header count](screenshots/week2-1-add-to-cart.png)

The cart drawer: quantity controls, remove buttons, line prices and the live subtotal. Checkout is a disabled placeholder.

![Cart drawer with quantity controls and subtotal](screenshots/week2-2-cart-drawer.png)

Search and category filter together: Gaming selected, "headphone" typed, one result.

![Search combined with a category filter](screenshots/week2-3-search-and-filter.png)

### Header
The search is a fixed-width pill, so focusing or typing never moves the links or the logo (focus shows as a white fill and a ring). The logo stays centred; the full link row shows from 1440px up, and below that the menu button opens the links.

## Run locally
```bash
npm install
npm run dev      # development
npm run build    # production build into dist/
```

## Structure
```
src/
├── components/  Header, Hero, CategorySection, ProductCard, ProductGrid, ClothingSection, CartSheet, Footer, SmartImage
│   └── ui/      animated-number, expandable-search, sheet, clothing-rail (EasyUI-based)
├── data/        products.js, categories.js, clothing.js
├── lib/         utils.js, motion.js
├── styles/      global.css (design tokens)
├── App.jsx
└── main.jsx
```
Every component lives in its own file and receives its data through props; the data files hold all products and text.

## Design notes
- Quiet monochrome graphite with black as the strong colour and one orange accent (`#ea580c`); Hanken Grotesk; full-width layout
- Layout follows the Skot hero and Cadence storefront references; components adapted from EasyUI (easyui.site, MIT): Search (now fixed width), Sheet, Animated Number; the clothing rail is the Clothing Rail Hero component from 21st.dev (`src/components/ui/product-rail-gallery.tsx`)
- Respects `prefers-reduced-motion`; form fields are 16px so iOS does not zoom

## Image credits
Product photos are from Unsplash (free licence). The clothing cut-outs come with the 21st.dev rail component demo and are served from `public/clothes/`. The Vespa cut-out was supplied by the shop owner.

## Screenshots
![Desktop](screenshots/desktop-top.png)

![Mobile](screenshots/mobile-top.png)

Full-page captures: `screenshots/desktop-full.png`, `screenshots/mobile-full.png`.

## Deployment
Live: https://omnistore-ten.vercel.app (Vercel, Vite preset, build `npm run build`, output `dist`).
