import React from 'react'

type BestItem = {
  id: number
  name: string
  price: string
  image: string
}

const bestSelling: BestItem[] = [
  { id: 1, name: 'Realme P4x 5G', price: '₹19,999', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop' },
  { id: 2, name: 'OnePlus Nord 5', price: '₹25,999', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400&auto=format&fit=crop' },
  { id: 3, name: 'Redmi 15C', price: '₹16,999', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop' },
  { id: 4, name: 'OPPO A6X', price: '₹14,999', image: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=400&auto=format&fit=crop' },
  { id: 5, name: 'Galaxy S26', price: '₹79,999', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400&auto=format&fit=crop' },
  { id: 6, name: 'iPhone 17', price: '₹109,999', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=400&auto=format&fit=crop' },
]

const BestSelling: React.FC = () => (
  <section className="bestsell-section">
    <div className="bestsell-header">
      <h2>Best Selling Smartphones</h2>
      <a className="view-all" href="#">View All →</a>
    </div>
    <div className="bestsell-track">
      {bestSelling.map((item) => (
        <article key={item.id} className="bestsell-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <img src={item.image} alt={item.name} className="bestsell-image" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
          <div style={{ padding: '1rem' }}>
          <h3>{item.name}</h3>
          <p>{item.price}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default BestSelling