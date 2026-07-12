import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as cartApi from '../api/cart';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], subtotal: 0 });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const data = await cartApi.getCart();
    setCart(data);
  }, []);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [refresh]);

  const addItem = useCallback(async (productId, quantity = 1) => {
    const data = await cartApi.addToCart(productId, quantity);
    setCart(data);
  }, []);

  const updateItem = useCallback(async (productId, quantity) => {
    const data = await cartApi.updateCartItem(productId, quantity);
    setCart(data);
  }, []);

  const removeItem = useCallback(async (productId) => {
    const data = await cartApi.removeCartItem(productId);
    setCart(data);
  }, []);

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, loading, itemCount, addItem, updateItem, removeItem, refresh }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
