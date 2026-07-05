import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0, pendingOrders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page admin-page">
      <Navbar variant="admin" />
      <div className="container">
        <h1>Admin Dashboard</h1>
        <p className="subtitle">Overview of your store</p>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{stats.products}</h3>
                <p>Products</p>
              </div>
              <div className="stat-card">
                <h3>{stats.customers}</h3>
                <p>Customers</p>
              </div>
              <div className="stat-card">
                <h3>{stats.orders}</h3>
                <p>Total Orders</p>
              </div>
              <div className="stat-card highlight">
                <h3>{stats.pendingOrders}</h3>
                <p>Pending Orders</p>
              </div>
            </div>

            <div className="admin-actions">
              <Link to="/admin/products" className="action-card">
                <h3>Manage Products</h3>
                <p>View, edit price, discount, availability, delete</p>
              </Link>
              <Link to="/admin/add-product" className="action-card">
                <h3>+ Add Product</h3>
                <p>Add new products to the store</p>
              </Link>
              <Link to="/admin/orders" className="action-card">
                <h3>View Orders</h3>
                <p>Manage customer orders</p>
              </Link>
              <Link to="/admin/customers" className="action-card">
                <h3>View Customers</h3>
                <p>See registered users</p>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
