import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import PriceDisplay from '../../components/PriceDisplay';
import { useCart } from '../../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id, quantity);
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="empty-state">Product not found</div>;

  const canBuy = product.isAvailable !== false && product.stock > 0;

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <Link to="/dashboard" className="back-link">
          ← Back to products
        </Link>
        <div className="product-detail">
          <img src={product.image} alt={product.name} className="detail-image" />
          <div className="detail-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            <PriceDisplay product={product} size="large" />
            <p className="detail-desc">{product.description}</p>
            {!canBuy ? (
              <p className="stock-info unavailable-text">Not Available</p>
            ) : (
              <p className="stock-info">{product.stock} in stock</p>
            )}

            {canBuy && (
              <div className="add-cart-row">
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="qty-input"
                />
                <button type="button" className="btn btn-primary" onClick={handleAddToCart}>
                  Add to Cart
                </button>
              </div>
            )}

            {message && (
              <div className={`alert ${message.includes('Failed') ? 'alert-error' : 'alert-success'}`}>{message}</div>
            )}

            <Link to="/cart" className="btn btn-outline">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
