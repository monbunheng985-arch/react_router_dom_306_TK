import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body text-center">
        <i className={`bi ${product.icon} display-3 text-primary`}></i>
        <h2 className="card-title h5 mt-3">{product.name}</h2>
        <p className="card-text text-secondary">{product.category}</p>
        <p className="fw-bold fs-5">${product.price}</p>
        <Link className="btn btn-primary" to={`/products/${product.id}`}>
          View Detail
        </Link>
      </div>
    </div>
  )
}

export default ProductCard
