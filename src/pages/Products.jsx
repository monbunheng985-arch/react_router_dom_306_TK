import { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

function Products() {
  const [keyword, setKeyword] = useState('')

  const results = products.filter((product) =>
    product.name.toLowerCase().includes(keyword.toLowerCase()),
  )

  return (
    <>
      <h1 className="mb-4">Products</h1>

      <input
        type="search"
        className="form-control mb-4"
        placeholder="Search products..."
        aria-label="Search products"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
      />

      {results.length === 0 && (
        <div className="alert alert-warning">No products found.</div>
      )}

      <div className="row g-4">
        {results.map((product) => (
          <div className="col-12 col-md-6 col-lg-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </>
  )
}

export default Products
