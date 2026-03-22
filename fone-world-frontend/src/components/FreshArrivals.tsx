import React from 'react'

type Arrival = {
  id: number
  title: string
  subtitle: string
  label: string
  color: string
}

const arrivals: Arrival[] = [
  { id: 1, title: 'Google Pixel 10a', subtitle: 'Buy Now', label: 'New', color: '#ff6b7f' },
  { id: 2, title: 'OPPO K14 5G', subtitle: 'Buy Now', label: 'Hot', color: '#163d71' },
  { id: 3, title: 'Nothing (R) Phone (4a)', subtitle: 'Starting ₹27999', label: 'New', color: '#f2f2f2' },
  { id: 4, title: 'Galaxy S26 Ultra', subtitle: 'Privacy Display', label: 'Premium', color: '#1a1a40' },
]

const FreshArrivals: React.FC = () => (
  <section className="arrivals-section">
    <h2>Fresh Arrivals</h2>
    <div className="arrivals-grid">
      {arrivals.map((item) => (
        <article key={item.id} className="arrival-card" style={{ background: item.color }}>
          <h3>{item.title}</h3>
          <p>{item.subtitle}</p>
          <span className="chip">{item.label}</span>
        </article>
      ))}
    </div>
  </section>
)

export default FreshArrivals