import axios from 'axios';

const axiosClient = axios.create({
  //baseURL:'http://127.0.0.1:8000/api/v1',
  baseURL: 'https://tolgakartal-byethost-react-api.wasmer.app/api/v1', // API endpoint kök dizini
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