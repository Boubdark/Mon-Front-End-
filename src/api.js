import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend
});

// Interceptor pour ajouter le token automatiquement
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token"); // récupère le token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
