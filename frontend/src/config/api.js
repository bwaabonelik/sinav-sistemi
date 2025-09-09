import axios from 'axios';
import MockAPIService from '../services/mockAPI';

const isDemoMode = !process.env.REACT_APP_API_URL || process.env.REACT_APP_API_URL === 'DEMO';

const API_BASE_URL = isDemoMode 
  ? 'http://localhost:5000' 
  : (process.env.REACT_APP_API_URL || 'http://localhost:3001/api');

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Token interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && !isDemoMode) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (email, password) => {
    if (isDemoMode) {
      return await MockAPIService.login(email, password);
    }
    return api.post('/auth/login', { email, password });
  },
  
  register: async (username, email, password) => {
    if (isDemoMode) {
      throw new Error('Demo modda kayıt açık değil');
    }
    return api.post('/auth/register', { username, email, password });
  }
};

// Questions API
export const questionsAPI = {
  getByCategory: async (category) => {
    if (isDemoMode) {
      return await MockAPIService.getQuestionsByCategory(category);
    }
    return api.get(`/questions/category/${category}`);
  },
  
  getRandom: async (count = 5) => {
    if (isDemoMode) {
      return await MockAPIService.getRandomQuestions(count);
    }
    return api.get(`/questions/random?count=${count}`);
  },
  
  getStats: async () => {
    if (isDemoMode) {
      return await MockAPIService.getCategoryStats();
    }
    return api.get('/questions/stats');
  }
};

// Users API  
export const usersAPI = {
  getProfile: async () => {
    if (isDemoMode) {
      return { data: JSON.parse(localStorage.getItem('demoUser')) };
    }
    return api.get('/users/profile');
  }
};

export default API_BASE_URL;
