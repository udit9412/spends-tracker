// frontend/src/services/api.js
import axios from 'axios';

const API_BASE = ''; 

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Global 401 interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const errorCode = error.response?.data?.error?.code;
      
      if (errorCode === 'NEED_GOOGLE_AUTH') {
        // MUST use full browser navigation for OAuth redirect
        window.location.href = '/api/auth/google';
        return new Promise(() => {}); // Stop error propagation
      }

      window.dispatchEvent(new Event('unauthorized'));
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  logout: () => api.post('/api/auth/logout'),
  getSession: () => api.get('/api/auth/session'),
  getTokenStatus: () => api.get('/api/tokens/status'),
};

export const spreadsheetService = {
  getSheetData: () => api.get('/api/sheet'),
  triggerSync: () => api.post('/api/sync'),
};

export default api;
