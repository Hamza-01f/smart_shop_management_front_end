import axiosInstance from "./axios";

export const orderAPI = {
     createOrder: (orderInfo) => axiosInstance.post('/orders',orderInfo),
     updateOrderStatus: (orderId, statusData) => axiosInstance.put(`/orders/${orderId}/status`, statusData),
     getOrderById: (orderId) => axiosInstance.get(`/orders/${orderId}`),
     getClientOrders: (clientId) => axiosInstance.get(`/orders/client/${clientId}`),
     getPendingOrders: () => axiosInstance.get('/orders/pending'),
     getClientOrdersPaginated: (clientId,page,size) => axiosInstance.get(`/orders/client/${clientId}`,{
        params: {page, size}
     })
}