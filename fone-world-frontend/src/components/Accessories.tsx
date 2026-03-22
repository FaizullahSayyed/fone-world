import React from 'react'

type Accessory = {
  id: number
  name: string
  desc: string
  price: string
}

const accessories: Accessory[] = [
  { id: 1, name: 'MagSafe Charger', desc: 'Fast wireless charging', price: '₹2,499' },
  { id: 2, name: 'In-Ear Wireless Earbuds', desc: 'Noise cancellation', price: '₹3,999' },
  { id: 3, name: 'Phone Case', desc: 'Shock resilient', price: '₹899' },
  { id: 4, name: 'Screen Guard', desc: 'Anti-scratch', price: '₹299' },
]

const Accessories: React.FC = () => (
  <section className="accessories-section">
    <h2>Accessories</h2>
    <div className="accessories-grid">
      {accessories.map((item) => (
        <article key={item.id} className="accessory-card">
          <h3>{item.name}</h3>
          <p>{item.desc}</p>
          <strong>{item.price}</strong>
        </article>
      ))}
    </div>
  </section>
)

export default Accessories