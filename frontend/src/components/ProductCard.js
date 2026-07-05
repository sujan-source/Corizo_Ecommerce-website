import { Link } from 'react-router-dom';
import PriceDisplay from './PriceDisplay';

const ProductCard = ({ product }) => {
  const unavailable = product.isAvailable === false || product.stock <= 0;

  return (
    <div className={`product-card ${unavailable ? 'unavailable' : ''}`}>
      <img src={product.image} alt={product.name} className="product-image" />
      {product.discount > 0 && <span className="card-discount">{product.discount}% OFF</span>}
      {unavailable && <span className="card-unavailable">Not Available</span>}
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <PriceDisplay product={product} />
        <Link to={`/product/${product._id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
