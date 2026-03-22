import React from 'react'

type Arrival = {
  id: number
  title: string
  subtitle: string
  label: string
  color: string
  image: string
}

const arrivals: Arrival[] = [
  { id: 1, title: 'Google Pixel 10a', subtitle: 'Buy Now', label: 'New', color: '#ff6b7f', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop' },
  { id: 2, title: 'OPPO K14 5G', subtitle: 'Buy Now', label: 'Hot', color: '#163d71', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop' },
  { id: 3, title: 'Nothing (R) Phone (4a)', subtitle: 'Starting ₹27999', label: 'New', color: '#333333', image: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=400&auto=format&fit=crop' },
  { id: 4, title: 'Galaxy S26 Ultra', subtitle: 'Privacy Display', label: 'Premium', color: '#1a1a40', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400&auto=format&fit=crop' },
]

const FreshArrivals: React.FC = () => (
  <section className="arrivals-section">
    <h2>Fresh Arrivals</h2>
    <div className="arrivals-grid">
      {arrivals.map((item) => (
        <article key={item.id} className="arrival-card" style={{ background: item.color, position: 'relative', overflow: 'hidden' }}>
          <img src={item.image} alt={item.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
          <h3 style={{ color: 'white', position: 'relative', zIndex: 2 }}>{item.title}</h3>
          <p style={{ color: 'white', position: 'relative', zIndex: 2 }}>{item.subtitle}</p>
          <span className="chip" style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 2 }}>{item.label}</span>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', zIndex: 1 }}></div>
        </article>
      ))}
    </div>
  </section>
)

export default FreshArrivals