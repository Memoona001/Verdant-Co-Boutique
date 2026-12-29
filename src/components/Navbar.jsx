import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Search, Heart, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { API_CATEGORIES } from '../services/productApi'

export default function Navbar({ searchQuery, setSearchQuery, onOpenCart, onOpenWishlist }) {
  const { cartCount } = useCart()
  const { wishlist } = useWishlist()

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand-logo">VERDANT &amp; CO.</Link>

        <nav className="nav-links">
          <NavLink to="/" end>All</NavLink>
          {API_CATEGORIES.map((c) => (
            <NavLink key={c.slug} to={`/category/${c.slug}`}>{c.label}</NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <Search size={14} color="#6b7280" />
            <input
              type="text"
              placeholder="Search styles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="icon-btn" onClick={onOpenWishlist} aria-label="Wishlist">
            <Heart size={17} />
            {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
          </button>
          <button className="icon-btn" onClick={onOpenCart} aria-label="Cart">
            <ShoppingBag size={17} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
