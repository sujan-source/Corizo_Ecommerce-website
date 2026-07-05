import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/price';

const PAYMENT_METHODS = [
  {
    id: 'Cash on Delivery',
    name: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: '💵',
    color: 'cod',
  },
  {
    id: 'GPay',
    name: 'Google Pay (GPay)',
    description: 'Pay instantly using UPI / GPay',
    icon: '📱',
    color: 'gpay',
  },
  {
    id: 'Amazon Pay',
    name: 'Amazon Pay',
    description: 'Pay securely with your Amazon account',
    icon: '🛒',
    color: 'amazon',
  },
  {
    id: 'eBay',
    name: 'eBay',
    description: 'Pay through eBay secure checkout',
    icon: '🏷️',
    color: 'ebay',
  },
];

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { refreshCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState('Cash on Delivery');
  const [upiId, setUpiId] = useState('');
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const shippingAddress = location.state?.shippingAddress;
  const total = location.state?.total;

  if (!shippingAddress) {
    return (
      <div className="page">
        <Navbar />
        <div className="container empty-state">
          <p>No order details found</p>
          <Link to="/cart" className="btn btn-primary">
            Back to Cart
          </Link>
        </div>
      </div>
    );
  }

  const isOnlinePayment = selectedMethod !== 'Cash on Delivery';

  const placeOrder = async () => {
    await API.post('/orders', { shippingAddress, paymentMethod: selectedMethod });
    await refreshCart();
    navigate('/order-success', { state: { paymentMethod: selectedMethod, total } });
  };

  const handlePlaceOrder = async () => {
    setError('');

    if (selectedMethod === 'GPay' && !upiId.trim()) {
      setError('Please enter your UPI ID for GPay');
      return;
    }

    setLoading(true);

    try {
      if (isOnlinePayment) {
        setProcessing(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setProcessing(false);
      }
      await placeOrder();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
      setProcessing(false);
    } finally {
      setLoading(false);
    }
  };

  const getButtonLabel = () => {
    if (loading && processing) return `Processing ${selectedMethod}...`;
    if (loading) return 'Placing Order...';
    if (selectedMethod === 'Cash on Delivery') return 'Place Order';
    return `Pay ${formatCurrency(total)} with ${selectedMethod}`;
  };

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <h1>Payment</h1>
        <p className="subtitle">Choose your preferred payment method</p>

        <div className="payment-card">
          <h2 className="payment-section-title">Select Payment Method</h2>

          <div className="payment-methods-list">
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className={`payment-method payment-${method.color} ${
                  selectedMethod === method.id ? 'selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selectedMethod === method.id}
                  onChange={() => setSelectedMethod(method.id)}
                />
                <span className="payment-icon">{method.icon}</span>
                <span className="payment-label">
                  <strong>{method.name}</strong>
                  <span>{method.description}</span>
                </span>
              </label>
            ))}
          </div>

          {selectedMethod === 'GPay' && (
            <div className="form-group payment-extra">
              <label>UPI ID / GPay Number</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@upi or 9876543210"
              />
            </div>
          )}

          {selectedMethod === 'Amazon Pay' && (
            <div className="payment-info-box amazon-info">
              You will be redirected to Amazon Pay to complete payment of {formatCurrency(total)}.
            </div>
          )}

          {selectedMethod === 'eBay' && (
            <div className="payment-info-box ebay-info">
              You will be redirected to eBay secure checkout to complete payment of {formatCurrency(total)}.
            </div>
          )}

          <div className="payment-summary">
            <p>
              <strong>Deliver to:</strong> {shippingAddress.name}, {shippingAddress.address},{' '}
              {shippingAddress.city} - {shippingAddress.pincode}
            </p>
            <p>
              <strong>Phone:</strong> {shippingAddress.phone}
            </p>
            <p>
              <strong>Payment method:</strong> {selectedMethod}
            </p>
            <p className="payment-total">
              <strong>Amount to pay:</strong> {formatCurrency(total)}
            </p>
          </div>

          {processing && (
            <div className="payment-processing">
              <div className="processing-spinner" />
              <p>Connecting to {selectedMethod}...</p>
            </div>
          )}

          {error && <div className="alert alert-error">{error}</div>}

          <button
            type="button"
            className={`btn btn-primary btn-lg btn-block payment-btn-${selectedMethod.replace(/\s/g, '-').toLowerCase()}`}
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {getButtonLabel()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
