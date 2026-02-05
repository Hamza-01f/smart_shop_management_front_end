import axios from "axios";

const API_URL = "http://localhost:9090/api"


 const axiosInstance = axios.create({
    baseUrl: API_URL,
    headers: {
        'Content-type': 'application/json',
    },
 });

 axiosInstance.interceptors.request.use(
    (config) => {
      const token  = localStorage.getItem('token');
      if(token){
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }

 );

 axiosInstance.interceptors.request.use(
   (response) => {return response.data},
   (error) => {
     if(error.response?.status === 401){
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
     }
     return Promise.reject(error.message);
   }
 );


 export default axiosInstance;