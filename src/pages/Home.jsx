import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

function Home() {
  const featured = products.slice(0, 3)

  return (
    <>
      <section className="bg-light rounded-3 p-5 mb-5">
        <h1 className="display-5 fw-bold">Welcome to Computer Shop</h1>
        <p className="fs-5">Laptops, monitors and accessories for everyone.</p>
        <Link className="btn btn-primary btn-lg" to="/products">
          Shop Now
</Link>
      </section>

      <h2 className="mb-4">Featured Products</h2>
      <div className="row g-4">
        {featured.map((product) => (
          <div className="col-12 col-md-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </>
  )
}

export default Home

