import axiosInstance from './axios';

export const paymentAPI = {
  processPayment: (paymentData) => axiosInstance.post('/payments', paymentData),
  updatePaymentStatus: (paymentId, status, encaissementDate) =>
    axiosInstance.put(`/payments/${paymentId}/status`, null, {
      params: { status, encaissementDate }
    }),
  getPaymentById: (paymentId) => axiosInstance.get(`/payments/${paymentId}`),
};