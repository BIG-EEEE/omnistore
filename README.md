# OmniStore

A single-store e-commerce storefront built for the SkillMe internship (Weeks 1 to 4: homepage, cart and search, real API data with routing, global cart with checkout). No backend; no real payments.

## Technologies
React 18, Vite 5, JavaScript (JSX), React Router, React Context, localStorage, DummyJSON API, Tailwind CSS v4, Framer Motion, lucide-react, npm.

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

In Week 2 the cart lived in `App.jsx` as `useState`; Week 4 moved it into Context (below).

### Week 2 screenshots
Adding products: the header count updates and each card shows how many are in the cart (1 iPhone, 2 headphones = 3 items).

![Add to cart and the live header count](screenshots/week2-1-add-to-cart.png)

The cart drawer: quantity controls, remove buttons, line prices and the live subtotal. Checkout is a disabled placeholder.

![Cart drawer with quantity controls and subtotal](screenshots/week2-2-cart-drawer.png)

Search and category filter together: Gaming selected, "headphone" typed, one result.

![Search combined with a category filter](screenshots/week2-3-search-and-filter.png)

### Header
The search is a fixed-width pill, so focusing or typing never moves the links or the logo (focus shows as a white fill and a ring). The logo stays centred; the full link row shows from 1440px up, and below that the menu button opens the links.

## Week 3: real products, routing and product pages
- **DummyJSON:** the grid loads `https://dummyjson.com/products?limit=30` inside `useEffect` (`src/hooks/useAsync.js`, `src/services/products.js`). It checks `response.ok`, shows a skeleton while loading, and shows an error panel with a "Try again" button when the request fails. The page is never blank.
- **Normalising:** `normalizeProduct()` maps DummyJSON fields (`thumbnail`, `images`, `discountPercentage`, ...) onto the shape the cards already used, and drops records missing an id, title or price. The "On sale" badge shows for products with a discount of 15% or more.
- **Categories** are built from the loaded products, so they always match the data. They work together with search.
- **Routes (React Router):** `/` store, `/product/:id` product page, `/checkout`, `/order-confirmed`, `*` Not Found. Cards link to their product page without a page reload.
- **Product page:** reads `useParams()`, fetches `https://dummyjson.com/products/:id`, shows images, title, price, category, description and rating, has loading and error states, uses the same add-to-cart as the grid, and works on a direct URL or refresh. An unknown id shows the Not Found page.
- **Recommendations:** the product page ends with "You may also like": four other products, same category first.
- The hero and the clothing rail still use local featured content (`src/data`); they are not part of the API grid. Lifting a clothing piece shows an "Add to cart" button that uses the same cart (clothing ids are strings such as `bone-tee`, so they never clash with the numeric API ids).

## Week 4: global cart, persistence and checkout
- **`src/context/CartContext.jsx`:** `CartProvider` and `useCart()` expose `cart`, `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, `totalItems` and `totalPrice` (derived with `reduce()`, never stored). The header, product cards, product page, cart drawer and checkout read the cart from context; no cart data is passed as props.
- **localStorage:** the cart is saved under the key `cart` and loaded on start. Corrupted JSON, wrong-shaped data or blocked storage fall back to an empty cart. Clearing the cart clears storage too.
- **Checkout (`/checkout`):** full name, phone, address and pincode as controlled inputs with labels. All fields are required, the phone must be exactly 10 digits and the pincode exactly 6; errors show beside each field, input is kept when validation fails, and an empty cart cannot be checked out.
- **Order confirmation:** a valid order gets a fake order number, the cart is cleared, and an "Order placed" page shows the number and the summary. No payment is taken.
- **Coupon (optional):** `SKILLME10` takes 10% off.

### Week 3 screenshots
![Products loaded from DummyJSON](screenshots/week3-1-products-from-api.jpg)
![Product detail page](screenshots/week3-2-product-detail-page.jpg)
![Recommended products](screenshots/week3-3-recommended-products.jpg)

### Week 4 screenshots
![Cart drawer fed by CartContext](screenshots/week4-1-cart-context-drawer.jpg)
![Checkout validation](screenshots/week4-2-checkout-validation.jpg)
![Order placed](screenshots/week4-3-order-placed.jpg)

## Testing
Checked by hand in Chrome against the dev server: search, categories, add and add-again, quantity changes, header count, persistence across reloads, product page by click and by direct URL, browser back, Not Found, API-failure error and retry, corrupted `cart` storage, checkout validation errors, coupon, order confirmation, and cart cleared after the order. `npm run build` succeeds. There is no automated test suite.

## Run locally
```bash
npm install
npm run dev      # development
npm run build    # production build into dist/
```

## Structure
```
src/
├── context/     CartContext.jsx
├── hooks/       useAsync.js
├── pages/       Home, ProductDetail, Checkout, OrderConfirmation, NotFound
├── services/    products.js (DummyJSON fetch and normalising)
├── components/  Header, Hero, CategorySection, ProductCard, ProductGrid, ClothingSection, CartSheet, Footer, SmartImage
│   └── ui/      animated-number, expandable-search, sheet, clothing-rail (EasyUI-based)
├── data/        products.js, categories.js, clothing.js
├── lib/         utils.js, motion.js
├── styles/      global.css (design tokens)
├── App.jsx
└── main.jsx
```
Every component lives in its own file. Product data comes from the API; the cart comes from context.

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
Vercel, Vite preset, build `npm run build`, output `dist`. `vercel.json` rewrites every path to `index.html` so direct links such as `/product/5` work. Live: https://omnistore-ten.vercel.app (Weeks 1 to 4, deployed and checked: direct product URL, add to cart, checkout and order confirmation).
