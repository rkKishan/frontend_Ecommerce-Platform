import client from './client';

export const listProducts = (categoryId) =>
  client.get('/products', { params: categoryId ? { categoryId } : {} }).then((r) => r.data);

export const getProduct = (id) => client.get(`/products/${id}`).then((r) => r.data);

export const searchProducts = (q) => client.get('/search', { params: { q } }).then((r) => r.data);

export const listCategories = () => client.get('/categories').then((r) => r.data);

export const createProduct = (payload) => client.post('/products', payload).then((r) => r.data);

export const updateProduct = (id, payload) => client.put(`/products/${id}`, payload).then((r) => r.data);

export const deleteProduct = (id) => client.delete(`/products/${id}`);

export const autoTagProduct = (payload) => client.post('/admin/products/auto-tag', payload).then((r) => r.data);
