import axiosInstance from './axios';

export const productAPI = {
  createProduct: (productData) => axiosInstance.post('/products', productData),
  updateProduct: (id, productData) => axiosInstance.put(`/products/${id}`, productData),
  deleteProduct: (id) => axiosInstance.delete(`/products/${id}`),
  getProductById: (id) => axiosInstance.get(`/products/${id}`),
  getAllProducts: () => axiosInstance.get('/products'),
  getProductsPaginated: (page, size) => axiosInstance.get('/products/paginated', { params: { page, size } }),
  searchProducts: (name) => axiosInstance.get('/products/search', { params: { name } }),
};