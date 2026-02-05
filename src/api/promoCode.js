import axiosInstance from './axios';

export const promoCodeAPI = {
  createPromoCode: (promoData) => axiosInstance.post('/promo-codes', promoData),
  updatePromoCodeStatus: (id, statusData) => 
    axiosInstance.patch(`/promo-codes/${id}/status`, statusData),
  getAllActivePromoCodes: () => axiosInstance.get('/promo-codes'),
  getPromoCodeByCode: (code) => axiosInstance.get(`/promo-codes/${code}`),
};