import React, { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { API_CATEGORIES } from '../services/productApi'
import { useDebounce } from '../hooks/useDebounce'

export default function Home({ products, loading, error, searchQuery, onOpenCart }) {
  const { slug } = useParams()
  const debouncedSearch = useDebounce(searchQuery, 250)
  const [sortBy, setSortBy] = useState('default')

  const activeCategory = API_CATEGORIES.find((c) => c.slug === slug)

  const filtered = useMemo(() => {
    let list = slug ? products.filter((p) => p.categorySlug === slug) : [...products]
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      )
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [products, slug, debouncedSearch, sortBy])

  return (
    <>
      {!slug && (
        <section className="hero-3d">
          <div className="bg-3d-scene" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="orb orb-3" />
            <span className="ring-3d" />
          </div>

          <div className="container hero-content">
            <span className="welcome-pill">Welcome to VERDANT &amp; CO.</span>
            <h1>Modern Modest Luxury for Women, Men &amp; Kids.</h1>
            <p>
              We are delighted to welcome you—discover curated modest outerwear, tailored menswear,
              kids essentials, fine jewellery, luxury bags, eyewear &amp; fragrances with interactive
              3D effects and live size selection.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="#catalog" className="btn-primary">Explore Collection</a>
              <Link to="/category/women-modest" className="btn-outline">Shop Women</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section" id="catalog">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>{activeCategory ? activeCategory.label : 'Signature Collection'}</h2>
              <p>{loading ? 'Loading catalog...' : `${filtered.length} curated products available`}</p>
            </div>
            <select className="cat-chip" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div className="cat-strip">
            <Link to="/" className={`cat-chip ${!slug ? 'active' : ''}`}>All Products</Link>
            {API_CATEGORIES.map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`} className={`cat-chip ${slug === c.slug ? 'active' : ''}`}>
                {c.label}
              </Link>
            ))}
          </div>

          {error ? (
            <div className="status-box">{error}</div>
          ) : loading ? (
            <div className="status-box">Loading boutique collection...</div>
          ) : filtered.length === 0 ? (
            <div className="status-box">No products matched your search.</div>
          ) : (
            <div className="grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onOpenCart={onOpenCart} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
