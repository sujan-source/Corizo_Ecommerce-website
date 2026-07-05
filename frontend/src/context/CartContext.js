import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import API from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [cartCount, setCartCount] = useState(0);

  const refreshCart = useCallback(async () => {
    if (!user || user.role === 'admin') {
      setCart({ items: [] });
      setCartCount(0);
      return;
    }
    try {
      const res = await API.get('/cart');
      setCart(res.data);
      setCartCount(res.data.items.reduce((sum, item) => sum + item.quantity, 0));
    } catch {
      setCart({ items: [] });
      setCartCount(0);
    }
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (productId, quantity = 1) => {
    const res = await API.post('/cart/add', { productId, quantity });
    setCart(res.data);
    setCartCount(res.data.items.reduce((sum, item) => sum + item.quantity, 0));
    return res.data;
  };

  const updateQuantity = async (productId, quantity) => {
    const res = await API.put(`/cart/update/${productId}`, { quantity });
    setCart(res.data);
    setCartCount(res.data.items.reduce((sum, item) => sum + item.quantity, 0));
  };

  const removeFromCart = async (productId) => {
    const res = await API.delete(`/cart/remove/${productId}`);
    setCart(res.data);
    setCartCount(res.data.items.reduce((sum, item) => sum + item.quantity, 0));
  };

  return (
    <CartContext.Provider value={{ cart, cartCount, addToCart, updateQuantity, removeFromCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
