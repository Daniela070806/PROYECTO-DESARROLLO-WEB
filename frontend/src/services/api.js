import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

// Interceptor para agregar token a las peticiones
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  error => Promise.reject(error)
);

export const authAPI = {
  register: (formData) => api.post('/auth/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  login: (credentials) => api.post('/auth/login', credentials)
};

export const challengesAPI = {
  getAll: () => api.get('/challenges'),
  create: (challengeData) => api.post('/challenges', challengeData),
  participate: (id) => api.post(`/challenges/${id}/participate`)
};

export const missionsAPI = {
  getAll: () => api.get('/missions')
};

export const rankingAPI = {
  getAll: () => api.get('/ranking')
};

export const achievementsAPI = {
  getAll: () => api.get('/achievements')
};

export const usersAPI = {
  getMe: () => api.get('/users/me')
};

// ⬇️ AGREGAR ESTA SECCIÓN AL FINAL
export const evidenceAPI = {
  getAll: () => api.get('/evidence'),
  create: (formData) => api.post('/evidence', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  approve: (id) => api.put(`/evidence/${id}/approve`),
  reject: (id) => api.put(`/evidence/${id}/reject`)
};



export default api;