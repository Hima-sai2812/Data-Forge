import axios from 'axios';

// Get backend URL from environment variable with fallback for local development
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

console.log('✅ Backend URL configured:', BACKEND_URL);

// Create axios instance
const api = axios.create({
  baseURL: BACKEND_URL,
  timeout: 300000, // 5 minutes timeout for large files
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // For FormData uploads, remove Content-Type to let browser set it with boundary
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    console.log('API Request:', config.method?.toUpperCase(), config.baseURL + config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API Error:', error.message, error.config?.url);
    return Promise.reject(error);
  }
);

export default api;
