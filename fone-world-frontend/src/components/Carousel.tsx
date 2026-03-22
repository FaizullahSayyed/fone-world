import React, { useState, useEffect } from 'react';
import './Carousel.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1600&auto=format&fit=crop',
    title: 'The Future of Mobile',
    subtitle: 'Discover the latest flagship devices with cutting edge technology.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=1600&auto=format&fit=crop',
    title: 'Uncompromised Design',
    subtitle: 'Experience sleek lines, stunning displays, and robust builds.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=1600&auto=format&fit=crop',
    title: 'Enhance Your World',
    subtitle: 'Shop our wide selection of premium accessories and gadgets.',
  }
];

const Carousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-carousel">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`carousel-slide ${index === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="carousel-overlay"></div>
          <div className="carousel-content">
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
            <button className="carousel-btn">Shop Now</button>
          </div>
        </div>
      ))}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`indicator ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
