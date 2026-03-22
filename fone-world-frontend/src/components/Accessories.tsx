import React from 'react'

type Accessory = {
  id: number
  name: string
  desc: string
  price: string
  image: string
}

const accessories: Accessory[] = [
  { id: 1, name: 'MagSafe Charger', desc: 'Fast wireless charging', price: '₹2,499', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=400&auto=format&fit=crop' },
  { id: 2, name: 'Wireless Earbuds', desc: 'Noise cancellation', price: '₹3,999', image: 'https://images.unsplash.com/photo-1590658268037-64112388cd20?q=80&w=400&auto=format&fit=crop' },
  { id: 3, name: 'Phone Case', desc: 'Shock resilient', price: '₹899', image: 'https://images.unsplash.com/photo-1541560052-5e137f229371?q=80&w=400&auto=format&fit=crop' },
  { id: 4, name: 'Smart Watch', desc: 'Fitness tracking', price: '₹4,299', image: 'https://images.unsplash.com/photo-1601593346740-925612772716?q=80&w=400&auto=format&fit=crop' },
]

const Accessories: React.FC = () => (
  <section className="accessories-section">
    <h2>Accessories</h2>
    <div className="accessories-grid">
      {accessories.map((item) => (
        <article key={item.id} className="accessory-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
          <img src={item.image} alt={item.name} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
          <div style={{ padding: '1rem' }}>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <strong>{item.price}</strong>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Accessories