import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductCard({ product, onOpenCart }) {
  const { dispatch } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const wished = isWishlisted(product.id)

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0] || 'M')
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height
    const ry = (px - 0.5) * 14
    const rx = (0.5 - py) * 14
    setTilt({ rx, ry, gx: px * 100, gy: py * 100 })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })

  return (
    <div className="card-3d-wrap">
      <article
        ref={cardRef}
        className="card"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <div
          className="card-glare"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.45), transparent 60%)`
          }}
        />
        <div className="card-media">
          {product.discountPercentage > 0 && (
            <span className="card-badge">-{product.discountPercentage}%</span>
          )}
          <button className="wish-btn" onClick={() => toggleWishlist(product)} aria-label="Wishlist">
            <Heart size={15} fill={wished ? '#14452f' : 'none'} color={wished ? '#14452f' : '#111827'} />
          </button>
          <Link to={`/product/${product.id}`} style={{ display: 'flex', height: '100%', width: '100%' }}>
            <img src={product.image} alt={product.title} loading="lazy" />
          </Link>
        </div>

        <div className="card-body">
          <div className="card-cat">{product.categoryLabel}</div>
          <Link to={`/product/${product.id}`}>
            <h3 className="card-title">{product.title}</h3>
          </Link>

          <div className="size-row">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                onClick={() => setSelectedSize(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="price-row">
            <span className="price">${product.price.toFixed(2)}</span>
            <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.8rem' }}>
              <Star size={13} fill="#14452f" color="#14452f" /> {product.rating}
            </span>
          </div>

          <div className="card-actions">
            <button
              className="btn-primary"
              onClick={() => {
                dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1, size: selectedSize } })
                if (onOpenCart) onOpenCart()
              }}
            >
              <ShoppingBag size={14} /> Add ({selectedSize})
            </button>
            <Link to={`/product/${product.id}`} className="btn-details">Details</Link>
          </div>
        </div>
      </article>
    </div>
  )
}
