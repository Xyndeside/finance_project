import axios, { type AxiosRequestConfig } from 'axios';

const raw = axios.create({
    baseURL: 'http://localhost:3000',
});

raw.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

raw.interceptors.response.use(
    (response) => {
        return response.data?.data !== undefined ? response.data.data : response.data;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);

const api = raw as unknown as {
    get<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
    post<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig,
    ): Promise<T>;
};

export default api;