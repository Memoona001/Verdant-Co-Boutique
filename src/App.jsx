import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { fetchAllProducts } from './services/productApi'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import WishlistDrawer from './components/WishlistDrawer'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const data = await fetchAllProducts()
        if (active) setProducts(data)
      } catch {
        if (active) setError('Could not load products.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  return (
    <div className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home products={products} loading={loading} error={error} searchQuery={searchQuery} onOpenCart={() => setCartOpen(true)} />} />
          <Route path="/category/:slug" element={<Home products={products} loading={loading} error={error} searchQuery={searchQuery} onOpenCart={() => setCartOpen(true)} />} />
          <Route path="/product/:id" element={<ProductDetails products={products} onOpenCart={() => setCartOpen(true)} />} />
          <Route path="*" element={<Home products={products} loading={loading} error={error} searchQuery={searchQuery} onOpenCart={() => setCartOpen(true)} />} />
        </Routes>
      </main>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <WishlistDrawer open={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </div>
  )
}
