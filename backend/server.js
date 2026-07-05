require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'E-commerce API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

const seedData = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@shop.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  const adminExists = await User.findOne({ email: adminEmail });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log(`Admin created: ${adminEmail} / ${adminPassword}`);
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany([
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30hr battery life.',
        price: 2499,
        category: 'Electronics',
        stock: 25,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      },
      {
        name: 'Smart Watch',
        description: 'Fitness tracker with heart rate monitor and GPS.',
        price: 3999,
        category: 'Electronics',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight breathable running shoes for everyday comfort.',
        price: 1899,
        category: 'Fashion',
        stock: 40,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      },
      {
        name: 'Leather Backpack',
        description: 'Stylish leather backpack with laptop compartment.',
        price: 2199,
        category: 'Fashion',
        stock: 20,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      },
      {
        name: 'Coffee Maker',
        description: 'Automatic drip coffee maker with programmable timer.',
        price: 3499,
        category: 'Home',
        stock: 12,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable waterproof speaker with deep bass.',
        price: 1299,
        category: 'Electronics',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      },
    ]);
    console.log('Sample products seeded');
  }
};

const startServer = async () => {
  await connectDB();
  await seedData();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`MongoDB: ${process.env.MONGODB_URI}`);
  });
};

startServer();
