import React from 'react'
import { X, Plus, Minus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartDrawer({ open, onClose }) {
  const { cart, dispatch, subtotal } = useCart()
  if (!open) return null

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</h3>
          <button className="icon-btn" onClick={onClose}><X size={17} /></button>
        </div>
        <div className="drawer-items">
          {cart.length === 0 ? (
            <p style={{ color: '#6b7280' }}>Your shopping bag is empty.</p>
          ) : (
            cart.map((item) => (
              <div key={item.cartKey} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>Size: <strong>{item.size}</strong></div>
                  <div style={{ color: '#14452f', fontWeight: 700 }}>${item.price.toFixed(2)}</div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { cartKey: item.cartKey, delta: -1 } })}><Minus size={13} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { cartKey: item.cartKey, delta: 1 } })}><Plus size={13} /></button>
                    <button style={{ marginLeft: 'auto', border: 'none', background: 'none' }} onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.cartKey })}>
                      <Trash2 size={15} color="#dc2626" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 12 }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                alert('Order placed successfully with VERDANT & CO.!')
                dispatch({ type: 'CLEAR_CART' })
                onClose()
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
