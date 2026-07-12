import client from './client';

export const listReviews = (productId) =>
  client.get(`/products/${productId}/reviews`).then((r) => r.data);

export const createReview = (productId, payload) =>
  client.post(`/products/${productId}/reviews`, payload).then((r) => r.data);

export const getReviewSummary = (productId) =>
  client.get(`/products/${productId}/reviews/summary`).then((r) => r.data);
