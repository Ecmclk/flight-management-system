// src/axios.js
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8085'
})

// Request interceptor → token ekle
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor → 401 yakala
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      // lazy import kullanıyoruz, böylece circular dependency kırılıyor
      const { useAuthStore } = require('@/stores/auth')
      const authStore = useAuthStore()
      authStore.logout()
    }
    return Promise.reject(err)
  }
)

export default api
