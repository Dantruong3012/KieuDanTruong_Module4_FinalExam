import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:8080/api/promotions',
    headers: { 'Content-Type': 'application/json' }
});

export const getPromotions = async (keyword = '') => {
    const response = await apiClient.get('', { params: { keyword } });
    return response.data;
};


export const searchPromotions = async (params) => {
    const response = await apiClient.get('/search', { params });
    return response.data;
};

export const createPromotion = async (dto) => {
    const response = await apiClient.post('', dto);
    return response.data;
};

export const updatePromotion = async (dto) => {
    const response = await apiClient.put('', dto);
    return response.data;
};

export const deletePromotion = async (id) => {
    return await apiClient.delete(`/${id}`);
};