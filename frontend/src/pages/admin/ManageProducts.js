import { useEffect, useState } from 'react';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import ImageUpload from '../../components/ImageUpload';
import { formatCurrency, getFinalPrice } from '../../utils/price';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  discount: 0,
  stock: 0,
  category: 'General',
  image: '',
  isAvailable: true,
};

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchProducts = () => {
    setLoading(true);
    API.get('/admin/products')
      .then((res) => setProducts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openEdit = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      discount: product.discount || 0,
      stock: product.stock,
      category: product.category,
      image: product.image,
      isAvailable: product.isAvailable !== false,
    });
    setMessage('');
    setError('');
  };

  const closeEdit = () => {
    setEditProduct(null);
    setForm(emptyForm);
    setError('');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      await API.put(`/products/${editProduct._id}`, {
        ...form,
        price: Number(form.price),
        discount: Number(form.discount),
        stock: Number(form.stock),
      });
      setMessage('Product updated successfully');
      fetchProducts();
      setTimeout(closeEdit, 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  const toggleAvailability = async (product) => {
    try {
      await API.put(`/products/${product._id}`, { isAvailable: !product.isAvailable });
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update availability');
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/products/${product._id}`);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  return (
    <div className="page admin-page">
      <Navbar variant="admin" />
      <div className="container">
        <div className="page-header manage-header">
          <div>
            <h1>Manage Products</h1>
            <p className="subtitle">View, update price, discount, availability, or delete products</p>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="empty-state">No products found. Add products first.</div>
        ) : (
          <div className="table-card">
            <table className="data-table manage-products-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Final Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div className="product-cell">
                        <img src={product.image} alt={product.name} />
                        <div>
                          <strong>{product.name}</strong>
                          <small>{product.category}</small>
                        </div>
                      </div>
                    </td>
                    <td>{formatCurrency(product.price)}</td>
                    <td>{product.discount || 0}%</td>
                    <td>
                      <strong>{formatCurrency(getFinalPrice(product))}</strong>
                    </td>
                    <td>{product.stock}</td>
                    <td>
                      <span className={`status-badge ${product.isAvailable !== false ? 'status-delivered' : 'status-cancelled'}`}>
                        {product.isAvailable !== false ? 'Available' : 'Not Available'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button type="button" className="btn btn-admin btn-sm" onClick={() => openEdit(product)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => toggleAvailability(product)}
                        >
                          {product.isAvailable !== false ? 'Mark Unavailable' : 'Mark Available'}
                        </button>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(product)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {editProduct && (
          <div className="modal-overlay" onClick={closeEdit}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h2>Edit Product</h2>
              <p className="subtitle">Update price, discount, stock, and availability</p>
              {error && <div className="alert alert-error">{error}</div>}
              {message && <div className="alert alert-success">{message}</div>}
              <form onSubmit={handleUpdate}>
                <div className="form-group">
                  <label>Product Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" value={form.description} onChange={handleChange} rows={3} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input type="number" name="price" value={form.price} onChange={handleChange} min={0} required />
                  </div>
                  <div className="form-group">
                    <label>Discount (%)</label>
                    <input type="number" name="discount" value={form.discount} onChange={handleChange} min={0} max={100} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Stock</label>
                    <input type="number" name="stock" value={form.stock} onChange={handleChange} min={0} required />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input name="category" value={form.category} onChange={handleChange} />
                  </div>
                </div>
                <ImageUpload value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
                <label className="checkbox-row">
                  <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} />
                  Product is available for customers
                </label>
                <p className="preview-price">
                  Final price after discount:{' '}
                  <strong>
                    {formatCurrency(
                      getFinalPrice({ price: Number(form.price) || 0, discount: Number(form.discount) || 0 })
                    )}
                  </strong>
                </p>
                <div className="modal-actions">
                  <button type="button" className="btn btn-outline" onClick={closeEdit}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-admin" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageProducts;
