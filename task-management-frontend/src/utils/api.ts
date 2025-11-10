import axios from 'axios';

// Création instance Axios
const api = axios.create({
  // Url de base de l api nestjs
  // Api tourne sur 3000, SANS /api à la fin
  baseURL: 'http://localhost:3000', 
});

api.interceptors.request.use(
  (config) => {
    // S'exécute que si on est coté navigateur
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('taskforge_token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;