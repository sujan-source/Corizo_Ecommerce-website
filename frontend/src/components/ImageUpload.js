import { useState } from 'react';
import API from '../api/axios';

const ImageUpload = ({ value, onChange }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, etc.)');
      return;
    }

    setError('');
    setUploading(true);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await API.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange(res.data.imageUrl);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="image-upload">
      <label className="form-group">
        <strong>Product Image</strong>
        <p className="upload-hint">Choose an image from your computer — do not paste a local path like C:\Users\...</p>
        <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
      </label>

      {uploading && <p className="upload-status">Uploading image...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {value && (
        <div className="image-preview">
          <img src={value} alt="Product preview" onError={(e) => (e.target.style.display = 'none')} />
          <small>{value}</small>
        </div>
      )}

      <div className="form-group" style={{ marginTop: '0.75rem' }}>
        <label>Or paste online image URL</label>
        <input
          name="image"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
        />
      </div>
    </div>
  );
};

export default ImageUpload;
