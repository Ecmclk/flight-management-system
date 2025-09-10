// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { jwtDecode } from 'jwt-decode'
import router from '@/router'
import { ElMessage } from 'element-plus'
import api from '@/axios'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)
  let logoutTimer = null

  const login = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
    startTokenWatcher()
  }

  const isForceLogout = ref()
  const logout = async () => {
    try {
      if (token.value) {
        await api.post('/api/user/logout')
      }
    } catch (error) {
      console.error('Logout API hatası:', error)
    } finally {
      token.value = null
      localStorage.removeItem('token')
      if (logoutTimer) clearTimeout(logoutTimer)

      // 🔥 Hem manuel logout hem token expire logout için event fırlat
      window.dispatchEvent(new Event('force-logout'))

      router.push({ name: 'Login' })
      ElMessage.error('Your session has ended. Please log in again.')
    }
  }

  const isLoggedIn = computed(() => !!token.value)

  const startTokenWatcher = () => {
    if (!token.value) return

    const decoded = jwtDecode(token.value)
    const exp = decoded.exp * 1000
    const timeout = exp - Date.now()

    if (timeout <= 0) {
      logout()
      ElMessage.error('Your session has expired. Please log in again.')
    } else {
      if (logoutTimer) clearTimeout(logoutTimer)
      logoutTimer = setTimeout(() => {
        logout()
        ElMessage.error('Your session has expired. Please log in again.')
      }, timeout)
    }
  }

  if (token.value) startTokenWatcher()

  return { token, login, logout, isLoggedIn, isForceLogout }
})
