import { Link, useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/products.js'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className="alert alert-danger">
        Product not found. <Link to="/products">Back to Products</Link>
      </div>
    )
  }

  return (
    <div className="row align-items-center g-5">
      <div className="col-md-5 text-center bg-light rounded-3 p-5">
        <i className={`bi ${product.icon} display-1 text-primary`}></i>
      </div>
      <div className="col-md-7">
        <span className="badge text-bg-secondary">{product.category}</span>
        <h1 className="mt-2">{product.name}</h1>
        <p className="fs-5">{product.description}</p>
        <p className="fs-2 fw-bold text-primary">${product.price}</p>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => navigate('/products')}
        >
          Back to Products
        </button>
      </div>
    </div>
  )
}

export default ProductDetail
