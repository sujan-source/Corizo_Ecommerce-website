import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import PriceDisplay from '../../components/PriceDisplay';
import { useCart } from '../../context/CartContext';
import { formatCurrency, getFinalPrice } from '../../utils/price';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();

  const items = cart.items.filter((item) => item.product);
  const total = items.reduce((sum, item) => sum + getFinalPrice(item.product) * item.quantity, 0);

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <h1>Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="empty-state">
            <p>Your cart is empty</p>
            <Link to="/dashboard" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {items.map((item) => (
                <div key={item.product._id} className="cart-item">
                  <img src={item.product.image} alt={item.product.name} />
                  <div className="cart-item-info">
                    <h3>{item.product.name}</h3>
                    <PriceDisplay product={item.product} size="small" />
                  </div>
                  <div className="cart-item-actions">
                    <input
                      type="number"
                      min={1}
                      max={item.product.stock}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.product._id, Number(e.target.value))}
                      className="qty-input"
                    />
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.product._id)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="cart-item-total">
                    {formatCurrency(getFinalPrice(item.product) * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Total: {formatCurrency(total)}</h2>
              <Link to="/checkout" className="btn btn-primary btn-lg">
                Proceed to Order
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
