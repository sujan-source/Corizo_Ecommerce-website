import { Link, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { formatCurrency } from '../../utils/price';

const PAYMENT_MESSAGES = {
  'Cash on Delivery': 'Your order has been placed. You will pay via Cash on Delivery when it arrives.',
  GPay: 'Payment successful via Google Pay (GPay). Your order has been placed.',
  'Amazon Pay': 'Payment successful via Amazon Pay. Your order has been placed.',
  eBay: 'Payment successful via eBay checkout. Your order has been placed.',
};

const OrderSuccess = () => {
  const location = useLocation();
  const paymentMethod = location.state?.paymentMethod || 'Cash on Delivery';
  const total = location.state?.total;

  return (
    <div className="page">
      <Navbar />
      <div className="container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p className="notification-text">{PAYMENT_MESSAGES[paymentMethod] || PAYMENT_MESSAGES['Cash on Delivery']}</p>
          {total != null && (
            <p className="success-amount">
              Paid via <strong>{paymentMethod}</strong> — {formatCurrency(total)}
            </p>
          )}
          <div className="success-actions">
            <Link to="/my-orders" className="btn btn-primary">
              View My Orders
            </Link>
            <Link to="/dashboard" className="btn btn-outline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
