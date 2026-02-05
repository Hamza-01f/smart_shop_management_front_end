import axiosInstance from "./axios";

export const authAPI = {
    login: (credentials) => axiosInstance.post('/auth/login',credentials),
    register: (userInfo) => axiosInstance.post('/auth/register',userInfo),
    logout: () => axiosInstance.post('/auth/logout'),
    getCurrentUser: () => axiosInstance.get('/auth/me'),
}

