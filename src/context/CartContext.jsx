import React, { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext()

const initialState = () => {
  try {
    const saved = localStorage.getItem('verdant_cart_v5')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, quantity = 1, size = 'M' } = action.payload
      const cartKey = `${product.id}-${size}`
      const existing = state.find((i) => i.cartKey === cartKey)
      if (existing) {
        return state.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        )
      }
      return [...state, { ...product, size, cartKey, quantity }]
    }
    case 'REMOVE_FROM_CART':
      return state.filter((i) => i.cartKey !== action.payload)
    case 'UPDATE_QTY':
      return state.map((i) =>
        i.cartKey === action.payload.cartKey
          ? { ...i, quantity: Math.max(1, i.quantity + action.payload.delta) }
          : i
      )
    case 'CLEAR_CART':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], initialState)
  useEffect(() => {
    try { localStorage.setItem('verdant_cart_v5', JSON.stringify(cart)) } catch {}
  }, [cart])

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0)
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, dispatch, cartCount, subtotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
