import axios from 'axios';

// Configuración base de axios
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para requests
api.interceptors.request.use(
    (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);

// Interceptor para responses
api.interceptors.response.use(
    (response) => {
        console.log(`API Response: ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        console.error('Response Error:', error);
        if (error.response?.status === 401) {
            // Manejar errores de autenticación
            sessionStorage.removeItem('currentUser');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Servicios de autenticación
export const authService = {
    async register(userData) {
        try {
            const response = await api.post('/login/createuser', userData);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    },

    async login(userData) {
        try {
            const response = await api.post('/login/authuser', userData);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    }
};

// Servicios de clientes
export const customerService = {
    async create(customerData) {
        try {
            const response = await api.post('/customer/createcustomer', customerData);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    },

    async findById(customerId) {
        try {
            const response = await api.get(`/customer/findcustomerbyid?customerid=${customerId}`);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    }
};

// Servicios de pedidos
export const orderService = {
    async create(orderData) {
        try {
            const response = await api.post('/order/createorder', orderData);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    },

    async updateStatus(orderData) {
        try {
            const response = await api.put('/order/updateorderstatus', orderData);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    },

    async findByCustomerId(customerId) {
        try {
            const response = await api.get(`/order/findorderbycustomerid?customerid=${customerId}`);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data || error.message };
        }
    }
};

export default api;