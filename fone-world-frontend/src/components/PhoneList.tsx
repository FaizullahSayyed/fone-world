import React, { useEffect, useRef, useState } from 'react'

type Phone = {
  id: number
  name: string
  brand: string
  price: string
  image: string
}

const phones: Phone[] = [
  { id: 1, name: 'Galaxy S26', brand: 'Samsung', price: '$999', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400&auto=format&fit=crop' },
  { id: 2, name: 'iPhone 17', brand: 'Apple', price: '$1099', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=400&auto=format&fit=crop' },
  { id: 3, name: 'Pixel 8', brand: 'Google', price: '$799', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop' },
  { id: 4, name: 'OnePlus 13', brand: 'OnePlus', price: '$849', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop' },
  { id: 5, name: 'Xperia 2', brand: 'Sony', price: '$899', image: 'https://images.unsplash.com/photo-1544445836-8ad60ceee0cc?q=80&w=400&auto=format&fit=crop' },
  { id: 6, name: 'Moto Z5', brand: 'Motorola', price: '$649', image: 'https://images.unsplash.com/photo-1528795259021-d8c86e14354c?q=80&w=400&auto=format&fit=crop' },
]

const PhoneList: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const slideTo = (index: number) => {
    const total = phones.length
    const newIndex = ((index % total) + total) % total
    setActive(newIndex)
    if (!carouselRef.current) return

    const card = carouselRef.current.children[newIndex] as HTMLElement | undefined
    if (card) {
      const container = carouselRef.current
      const offset = card.offsetLeft - (container.clientWidth - card.clientWidth) / 2
      container.scrollTo({ left: offset, behavior: 'smooth' })
    }
  }

  const next = () => slideTo(active + 1)
  const prev = () => slideTo(active - 1)

  useEffect(() => {
    const timer = setInterval(() => {
      next()
    }, 3000)
    return () => clearInterval(timer)
  }, [active])

  return (
    <section className="carousel-section">
      <div className="carousel-header">
        <h2>Top 6 Phones</h2>
        <div className="carousel-controls">
          <button className="carousel-btn" onClick={prev} aria-label="Prev">
            ◀
          </button>
          <button className="carousel-btn" onClick={next} aria-label="Next">
            ▶
          </button>
        </div>
      </div>

      <div className="carousel-wrapper" ref={carouselRef}>
        {phones.map((phone, idx) => (
          <article key={phone.id} className={`phone-card ${active === idx ? 'active' : ''}`} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <img src={phone.image} alt={phone.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '1rem' }}>
              <h3>{phone.name}</h3>
              <p>{phone.brand}</p>
              <p>{phone.price}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="carousel-dots">
        {phones.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${active === idx ? 'active' : ''}`}
            onClick={() => slideTo(idx)}
            aria-label={`Go to ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default PhoneList
