import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = ({ variant = 'user' }) => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(isAdmin ? '/admin/login' : '/login');
  };

  if (variant === 'admin') {
    return (
      <nav className="navbar admin-nav">
        <div className="nav-brand">ShopAdmin</div>
        <div className="nav-links">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/products">Manage Products</Link>
          <Link to="/admin/add-product">Add Product</Link>
          <Link to="/admin/orders">Orders</Link>
          <Link to="/admin/customers">Customers</Link>
          {user && (
            <button type="button" className="btn-link" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="nav-brand">
        ShopEase
      </Link>
      <div className="nav-links">
        <Link to="/dashboard">Products</Link>
        {user && (
          <>
            <Link to="/cart">Cart ({cartCount})</Link>
            <Link to="/my-orders">My Orders</Link>
            <button type="button" className="btn-link" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/admin/login" className="admin-link">
              Admin
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
