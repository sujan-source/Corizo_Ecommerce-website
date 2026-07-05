import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency, getFinalPrice } from '../../utils/price';

const Checkout = () => {
  const { user } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    pincode: '',
  });

  const items = cart.items.filter((item) => item.product);
  const total = items.reduce((sum, item) => sum + getFinalPrice(item.product) * item.quantity, 0);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/payment', { state: { shippingAddress: form, total } });
  };

  if (items.length === 0) {
    return (
      <div className="page">
        <Navbar />
        <div className="container empty-state">
          <p>Cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <h1>Order Details</h1>
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Shipping Address</h2>
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Address</label>
              <textarea name="address" value={form.address} onChange={handleChange} rows={3} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Pincode</label>
                <input name="pincode" value={form.pincode} onChange={handleChange} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              Continue to Payment
            </button>
          </form>

          <div className="order-summary">
            <h2>Order Summary</h2>
            {items.map((item) => (
              <div key={item.product._id} className="summary-item">
                <span>
                  {item.product.name} x {item.quantity}
                </span>
                <span>{formatCurrency(getFinalPrice(item.product) * item.quantity)}</span>
              </div>
            ))}
            <div className="summary-total">
              <strong>Total</strong>
              <strong>{formatCurrency(total)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
