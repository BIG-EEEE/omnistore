# OmniStore

A multi-category, single-store e-commerce storefront homepage, built for the SkillMe internship (Week 1). Static, no backend.

## Technologies
React 18, Vite 5, JavaScript (JSX), Tailwind CSS v4, Framer Motion, lucide-react, npm.

## Week 1 features
- Responsive header with an expandable search (Ctrl/Cmd + K) that filters the products as you type, a cart pill and a mobile menu
- Hero: the Vespa Rally 200 as a cut-out breaking out of a curved panel
- "Shop by category" circles that double as the product filter
- Product grid (9 products) with wishlist heart, rating and an add-to-cart button
- Cart drawer with quantity controls, remove and a running subtotal (state lives in `App`, passed down as props)
- Clothing line: pieces hanging from a rail on hangers; brush along it, drag a hanger, click to lift a piece and turn it to see the back (keyboard: arrows, Home, End, Enter, Esc)
- "On sale" badge on cards whose product has `onSale: true`
- Image fallback when a source fails to load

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
- Layout follows the Skot hero and Cadence storefront references; components adapted from EasyUI (easyui.site, MIT): Expandable Search, Sheet, Animated Number; the clothing rail is the Clothing Rail Hero component from 21st.dev (`src/components/ui/product-rail-gallery.tsx`)
- Respects `prefers-reduced-motion`; form fields are 16px so iOS does not zoom

## Image credits
Product photos are from Unsplash (free licence). The clothing cut-outs come with the 21st.dev rail component demo and are served from `public/clothes/`. The Vespa cut-out was supplied by the shop owner.

## Screenshots
![Desktop](screenshots/desktop-top.png)

![Mobile](screenshots/mobile-top.png)

Full-page captures: `screenshots/desktop-full.png`, `screenshots/mobile-full.png`.

## Deployment
Live: https://omnistore-ten.vercel.app (Vercel, Vite preset, build `npm run build`, output `dist`).
