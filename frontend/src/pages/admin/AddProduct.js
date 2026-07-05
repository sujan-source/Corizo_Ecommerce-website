import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import ImageUpload from '../../components/ImageUpload';

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    discount: 0,
    image: '',
    category: 'General',
    stock: 10,
    isAvailable: true,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await API.post('/products', {
        ...form,
        price: Number(form.price),
        discount: Number(form.discount),
        stock: Number(form.stock),
      });
      setSuccess('Product added successfully!');
      setForm({ name: '', description: '', price: '', discount: 0, image: '', category: 'General', stock: 10, isAvailable: true });
      setTimeout(() => navigate('/admin/dashboard'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page admin-page">
      <Navbar variant="admin" />
      <div className="container">
        <h1>Add Product</h1>
        <div className="form-card">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} required />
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
            <button type="submit" className="btn btn-admin" disabled={loading}>
              {loading ? 'Adding...' : 'Add Product'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
