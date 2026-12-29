import React from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'

export default function WishlistDrawer({ open, onClose }) {
  const { wishlist, toggleWishlist } = useWishlist()
  if (!open) return null

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>Wishlist ({wishlist.length})</h3>
          <button className="icon-btn" onClick={onClose}><X size={17} /></button>
        </div>
        <div className="drawer-items">
          {wishlist.length === 0 ? (
            <p style={{ color: '#6b7280' }}>No saved items yet.</p>
          ) : (
            wishlist.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div style={{ flex: 1 }}>
                  <Link to={`/product/${item.id}`} onClick={onClose} style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</Link>
                  <div style={{ fontWeight: 700, color: '#14452f' }}>${item.price.toFixed(2)}</div>
                </div>
                <button className="btn-details" onClick={() => toggleWishlist(item)}>Remove</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
