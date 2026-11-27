import ClothingRailHero from './ui/product-rail-gallery'
import clothing from '../data/clothing'

/* The clothing line: a rail you can brush, slide and lift pieces from (ui/product-rail-gallery, a ported 21st.dev component).
   The photos already include a hanger, so the component's own hanger is switched off. */
export default function ClothingSection() {
  return (
    <section id="clothing" className="px-4 pt-16 sm:px-8 lg:px-12" aria-label="Clothing line">
      <ClothingRailHero
        items={clothing}
        hanger="none"
        eyebrow="New season"
        heading="Clothing line"
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay
        className="rounded-[2rem]"
      />
    </section>
  )
}
