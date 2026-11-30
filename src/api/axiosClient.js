import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://tolgakartal-byethost-react-api.wasmer.app/api', // API endpoint kök dizini
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Admin tarafında yapılan isteklerde varsa token'ı otomatik ekle
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;