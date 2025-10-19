import axios from 'axios';

// Set your backend API base URL here
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example GET request
export const fetchProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

// Example POST request for login
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

// Add more methods for cart, orders, etc.

export default api;