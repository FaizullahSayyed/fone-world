import React from 'react'

type BestItem = {
  id: number
  name: string
  price: string
}

const bestSelling: BestItem[] = [
  { id: 1, name: 'Realme P4x 5G', price: '₹19,999' },
  { id: 2, name: 'OnePlus Nord 5', price: '₹25,999' },
  { id: 3, name: 'Redmi 15C', price: '₹16,999' },
  { id: 4, name: 'OPPO A6X', price: '₹14,999' },
  { id: 5, name: 'Galaxy S26', price: '₹79,999' },
  { id: 6, name: 'iPhone 17', price: '₹109,999' },
]

const BestSelling: React.FC = () => (
  <section className="bestsell-section">
    <div className="bestsell-header">
      <h2>Best Selling Smartphones</h2>
      <a className="view-all" href="#">View All →</a>
    </div>
    <div className="bestsell-track">
      {bestSelling.map((item) => (
        <article key={item.id} className="bestsell-card">
          <div className="bestsell-image"></div>
          <h3>{item.name}</h3>
          <p>{item.price}</p>
        </article>
      ))}
    </div>
  </section>
)

export default BestSelling