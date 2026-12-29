import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Heart, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductDetails({ products, onOpenCart }) {
  const { id } = useParams()
  const product = products.find((p) => String(p.id) === String(id))
  const { dispatch } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const [qty, setQty] = useState(1)
  const [size, setSize] = useState(product?.sizes?.[1] || product?.sizes?.[0] || 'M')

  if (!product) {
    return (
      <section className="section">
        <div className="container status-box">
          <p>Product not found.</p>
          <Link to="/" className="btn-outline" style={{ marginTop: 12 }}>Back to Catalog</Link>
        </div>
      </section>
    )
  }

  const wished = isWishlisted(product.id)

  return (
    <section className="section">
      <div className="container">
        <Link to={`/category/${product.categorySlug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20, color: '#14452f' }}>
          <ArrowLeft size={16} /> Back to {product.categoryLabel}
        </Link>

        <div className="details-grid">
          <div className="details-img-box">
            <img src={product.image} alt={product.title} />
          </div>
          <div>
            <div className="card-cat">{product.categoryLabel} · {product.brand}</div>
            <h1 style={{ fontSize: '2.1rem', margin: '8px 0 12px' }}>{product.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <span className="price" style={{ fontSize: '1.5rem' }}>${product.price.toFixed(2)}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.9rem' }}>
                <Star size={15} fill="#14452f" color="#14452f" /> {product.rating}
              </span>
            </div>
            <p style={{ color: '#4b5563', marginBottom: 18 }}>{product.description}</p>

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: 8 }}>Select Size:</div>
              <div className="size-row">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`size-btn ${size === s ? 'active' : ''}`}
                    style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                style={{ width: 68, padding: 10, borderRadius: 999, border: '1px solid #e5e7eb', textAlign: 'center' }}
              />
              <button
                className="btn-primary"
                onClick={() => {
                  dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: qty, size } })
                  onOpenCart()
                }}
              >
                <ShoppingBag size={16} /> Add to Cart ({size})
              </button>
              <button className="btn-outline" onClick={() => toggleWishlist(product)}>
                <Heart size={15} fill={wished ? '#14452f' : 'none'} /> {wished ? 'Saved' : 'Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
