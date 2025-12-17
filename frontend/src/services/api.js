import axios from 'axios';

const api = axios.create({
    baseURL: '/api'
});

api.interceptors.request.use(config => {
    // If we had JWT, we would attach it here
    return config;
}, error => {
    return Promise.reject(error);
});

export default api;
