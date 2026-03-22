import React from 'react'
import { Link } from 'react-router-dom'
import { FaRobot, FaPhoneAlt } from 'react-icons/fa'
import Header from '../components/Header'
import Carousel from '../components/Carousel'
import PhoneList from '../components/PhoneList'
import FreshArrivals from '../components/FreshArrivals'
import BestSelling from '../components/BestSelling'
import Accessories from '../components/Accessories'
import Footer from '../components/Footer'

const Home: React.FC = () => (
  <div className="app-layout">
    <Header />
    <main className="main-content">
      <Carousel />
      <div style={{ margin: '1rem' }}>
        <p>Explore top phones, prices, and features in one place.</p>
        <PhoneList />
        <FreshArrivals />
        <BestSelling />
        <Accessories />

        <section className="ai-actions-section">
          <h2>AI & Request Help</h2>
          <div className="ai-button-row">
            <Link to="/ai-recommend-form" className="primary-btn">
              <FaRobot style={{ marginRight: '0.5rem' }} /> AI Recommended
            </Link>
            <Link to="/request-phone-form" className="primary-btn secondary">
              <FaPhoneAlt style={{ marginRight: '0.5rem' }} /> Request a Phone
            </Link>
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </div>
)

export default Home
