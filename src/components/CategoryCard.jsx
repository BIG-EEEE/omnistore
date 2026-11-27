import SmartImage from './SmartImage'

export default function CategoryCard({ category }) {
  return (
    <a className="cat-card" href="#featured">
      <div className="cat-img"><SmartImage src={category.image} alt="" /></div>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
    </a>
  )
}
