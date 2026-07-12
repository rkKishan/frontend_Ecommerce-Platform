import client from './client';

export const getCart = () => client.get('/cart').then((r) => r.data);

export const addToCart = (productId, quantity = 1) =>
  client.post('/cart/items', { productId, quantity }).then((r) => r.data);

export const updateCartItem = (productId, quantity) =>
  client.put(`/cart/items/${productId}`, { quantity }).then((r) => r.data);

export const removeCartItem = (productId) =>
  client.delete(`/cart/items/${productId}`).then((r) => r.data);

export const checkout = (payload) => client.post('/orders/checkout', payload).then((r) => r.data);
