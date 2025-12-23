import React, {useState, useEffect} from 'react'
import Header from './components/Header'
import FilterSidebar from './components/FilterSidebar'
import ProductCard from './components/ProductCard'
import Footer from './components/Footer'
import './App.css'

const App = () => {
  const [products, setProducts] = useState([])
  const [showFilter, setShowFilter] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [sortOption, setSortOption] = useState('RECOMMENDED')

  // Fetching data from Fake Store API (2025 compatible)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true)
        const response = await fetch('fakestoreapi.com')
        const data = await response.json()
        setProducts(data)
        setIsLoading(false)
      } catch (error) {
        console.error('Error fetching market data:', error)
        setIsLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const toggleFilter = () => {
    setShowFilter(!showFilter)
  }

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <section className="plp-hero">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p>
            Explore the latest trends in the 2025 collection. Quality products
            curated for your professional lifestyle.
          </p>
        </section>

        <section className="utility-bar">
          <div className="utility-left">
            <span className="item-count">{products.length} ITEMS</span>
            <button className="filter-toggle-btn" onClick={toggleFilter}>
              {showFilter ? (
                <span>
                  <span className="arrow">‹</span> HIDE FILTER
                </span>
              ) : (
                <span>
                  <span className="arrow">›</span> SHOW FILTER
                </span>
              )}
            </button>
          </div>

          <div className="utility-right">
            <select
              className="sort-select"
              value={sortOption}
              onChange={e => setSortOption(e.target.value)}
            >
              <option value="RECOMMENDED">RECOMMENDED</option>
              <option value="NEWEST">NEWEST FIRST</option>
              <option value="LOW-HIGH">PRICE: LOW TO HIGH</option>
              <option value="HIGH-LOW">PRICE: HIGH TO LOW</option>
            </select>
          </div>
        </section>

        <hr className="divider" />

        <section className="content-layout">
          {showFilter && (
            <div className="sidebar-wrapper">
              <FilterSidebar />
            </div>
          )}

          <div className={`grid-wrapper ${!showFilter ? 'full-width' : ''}`}>
            {isLoading ? (
              <div className="loading-state">
                Loading professional products...
              </div>
            ) : (
              <div className="product-grid">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
