import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token from sessionStorage
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('jwt_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle 401 & 403 Session Expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Clear token and user from sessionStorage
      sessionStorage.removeItem('jwt_token');
      sessionStorage.removeItem('username');
      // Redirect to login if not already on login or register
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: async (userData) => {
    const response = await api.post('/register', userData);
    return response.data;
  },
  login: async (credentials) => {
    const response = await api.post('/login', credentials);
    // If backend returns raw token string or { token: "..." }
    let token = '';
    if (typeof response.data === 'string') {
      token = response.data;
    } else if (response.data && response.data.token) {
      token = response.data.token;
    }
    return token;
  },
};

export const studentService = {
  getAll: async () => {
    const response = await api.get('/students');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },
  create: async (student) => {
    const response = await api.post('/students', student);
    return response.data;
  },
  update: async (id, student) => {
    const response = await api.put(`/students/${id}`, student);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  },
};

export default api;
