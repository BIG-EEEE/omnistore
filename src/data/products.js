const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=90`

const products = [
  { id: 1, title: 'iPhone 14 Pro', price: 469.0, category: 'Phones & Tablets', rating: 4.5, image: img('photo-1592750475338-74b7b21085ab') },
  { id: 2, title: 'Airpods', price: 169.0, category: 'Airpods', rating: 4.5, image: img('photo-1600294037681-c80b4cb5b434') },
  { id: 3, title: 'PS5 Gaming Console', onSale: true, price: 699.99, category: 'Gaming', rating: 4.5, image: img('photo-1606813907291-d86efa9b94db') },
  { id: 4, title: 'iPhone 16 Plus', price: 1099.99, category: 'Phones & Tablets', rating: 4.5, image: img('photo-1511707171634-5f897ff02aa9') },
  { id: 5, title: 'Macbook Pro 2023', price: 869.0, category: 'Laptops', rating: 4.5, image: img('photo-1517336714731-489689fd1ca8') },
  { id: 6, title: 'Gaming Headphone', onSale: true, price: 29.99, category: 'Gaming', rating: 4.5, image: img('photo-1546435770-a3e426bf472b') },
  { id: 7, title: 'MacBook Pro M1', price: 869.99, category: 'Laptops', rating: 4.5, image: img('photo-1496181133206-80ce9b88a853') },
  { id: 8, title: 'Apple AirPods Pro', onSale: true, price: 169.0, category: 'Airpods', rating: 4.5, image: img('photo-1606220588913-b3aacb4d2f46') },
  { id: 9, title: 'Vespa Rally 200', price: 1299.0, category: 'Scooters', rating: 4.5, cutout: true, image: '/scooter.png', heroImage: '/scooter.png' },
]
export default products
