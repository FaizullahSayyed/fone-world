import React from 'react'
import { Link } from 'react-router-dom'

type AIPhone = {
  id: number
  name: string
  reason: string
  price: string
  image: string
}

const aiPhones: AIPhone[] = [
  {
    id: 1,
    name: 'Galaxy S26 AI Edition',
    reason: 'Best battery + AI camera',
    price: '₹85,999',
    image: 'https://images.unsplash.com/photo-1551836022-c5d6f7d7e0f9?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 2,
    name: 'iPhone 17 Pro AI',
    reason: 'AI personal assistant optimized',
    price: '₹1,09,999',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 3,
    name: 'Pixel 8a AI',
    reason: 'AI photo editing onboard',
    price: '₹59,999',
    image: 'https://images.unsplash.com/photo-1525201548074-ff5695d54874?auto=format&fit=crop&w=500&q=60'
  },
]

const AIRecommended: React.FC = () => (
  <section className="ai-section">
    <h2>AI Recommended Phones</h2>
    <div className="ai-grid">
      {aiPhones.map((item) => (
        <article key={item.id} className="ai-card">
          <img src={item.image} alt={item.name} className="ai-card-img" />
          <h3>{item.name}</h3>
          <p>{item.reason}</p>
          <span>{item.price}</span>
          <Link
            to={`/ai-recommend-form?phone=${encodeURIComponent(item.name)}`}
            className="ai-action-btn"
          >
            Go to AI Recommendation
          </Link>
        </article>
      ))}
    </div>
  </section>
)

export default AIRecommended