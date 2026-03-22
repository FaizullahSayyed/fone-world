import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch, FaHeart, FaShoppingCart, FaBars, FaUserCircle } from 'react-icons/fa'
import { FiSmartphone } from 'react-icons/fi'
import './Header.css'

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const userName = localStorage.getItem('userName')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
    navigate('/')
  }

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <FiSmartphone className="logo-icon" />
          <span className="logo-text">Fone World</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {/* Search Bar */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search phones..."
              className="search-input"
            />
            <button className="search-btn"><FaSearch /></button>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="icon-btn" title="Wishlist">
              <FaHeart />
            </button>
            <button className="icon-btn cart-btn" title="Cart">
              <FaShoppingCart />
              <span className="cart-count">3</span>
            </button>
            {userName ? (
              <div className="user-profile">
                <FaUserCircle className="user-icon" />
                <span className="user-name">{userName}</span>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <button className="login-btn" onClick={() => navigate('/login')}>Login</button>
            )}
          </div>
        </nav>

        {/* Mobile Search + Burger */}
        <div className="mobile-actions">
          <div className="mobile-inline-search">
            <input
              type="text"
              placeholder="Search phones..."
              className="mobile-inline-search-input"
            />
            <button className="mobile-inline-search-btn"><FaSearch /></button>
          </div>
          <button onClick={toggleMenu} className="mobile-menu-btn">
            <FaBars />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        {/* Mobile Action Buttons */}
        <div className="mobile-action-buttons">
          <button className="mobile-icon-btn" title="Wishlist">
            <FaHeart className="mobile-icon" />
            <span className="mobile-label">Wishlist</span>
          </button>
          <button className="mobile-icon-btn" title="Cart">
            <FaShoppingCart className="mobile-icon" />
            <span className="mobile-label">Cart</span>
            <span className="mobile-cart-count">3</span>
          </button>
          {userName ? (
            <div className="mobile-user-profile">
              <FaUserCircle className="mobile-user-icon" />
              <span className="mobile-user-name">{userName}</span>
              <button className="mobile-logout-btn" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>Logout</button>
            </div>
          ) : (
            <button className="mobile-login-btn" onClick={() => { navigate('/login'); setIsMenuOpen(false); }}>Login</button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
