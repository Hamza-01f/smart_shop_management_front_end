import axiosInstance from "./axios";

export const clientAPI = {
    getCurrentClient: () => axiosInstance.get('/clients/me'),
    getClientStats: () => axiosInstance.get('/clients/me/stats'),
    getClientById: (clientId) => axiosInstance.get(`/clients/${clientId}`),
    getAllClients: () => axiosInstance.get('/clients/all'),
    updateClient: (clientId, clientInfo) => axiosInstance.put(`/clients/${clientId}`, clientInfo),
    deleteClient: (clientId) => axiosInstance.delete(`/clients/${clientId}`)
}