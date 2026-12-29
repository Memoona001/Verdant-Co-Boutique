import React from 'react'
import { Link } from 'react-router-dom'
import { API_CATEGORIES } from '../services/productApi'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ color: '#fff', marginBottom: 10 }}>VERDANT &amp; CO.</div>
            <p style={{ fontSize: '0.86rem', color: '#cbd5e1', maxWidth: 340 }}>
              Modern modest luxury boutique for Women, Men &amp; Kids with interactive 3D cards,
              live size selection, and curated aesthetic essentials.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            {API_CATEGORIES.slice(0, 4).map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`}>{c.label}</Link>
            ))}
          </div>
          <div>
            <h4>Accessories</h4>
            {API_CATEGORIES.slice(4).map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`}>{c.label}</Link>
            ))}
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} VERDANT &amp; CO. All Rights Reserved.</div>
      </div>
    </footer>
  )
}
