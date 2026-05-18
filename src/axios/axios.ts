import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'http://localhost:8081/api',
    headers: { 'Content-Type': 'application/json' }
});

// Add JWT token to every request
axiosInstance.interceptors.request.use(
    (config) => {
        const jwToken = localStorage.getItem('jwt_token');
        if (jwToken) {
            config.headers.Authorization = `Bearer ${jwToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;