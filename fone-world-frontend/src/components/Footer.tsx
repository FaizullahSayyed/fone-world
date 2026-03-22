import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import './Footer.css'

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="footer-container">
      {/* Social Media Section */}
      <div className="social-section">
        <h3>Follow Us</h3>
        <div className="social-buttons">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn facebook"
            aria-label="Follow us on Facebook"
          >
            <FaFacebookF /> Facebook
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn instagram"
            aria-label="Follow us on Instagram"
          >
            <FaInstagram /> Instagram
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn twitter"
            aria-label="Follow us on Twitter"
          >
            <FaTwitter /> Twitter
          </a>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="copyright-section">
        <p className="copyright">
          © 2026 <strong>Netbits</strong>. All rights reserved.
          <br />
          Developed by <strong>Sayyed Faizullah</strong>
        </p>
      </div>
    </div>
  </footer>
)

export default Footer