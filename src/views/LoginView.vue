<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const auth = useAuthStore()
const router = useRouter()

const userName = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin () {
  if (!userName.value || !password.value) {
    alert('Kullanıcı adı ve şifre giriniz!')
    return
  }

  loading.value = true // 🔥 Buton yükleniyor

  try {
    const response = await axios.post(
      'http://localhost:8085/api/user/login',
      {
        userName: userName.value,
        password: password.value
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )

    const token = response.data.token
    if (!token) {
      alert('Token alınamadı! Backend yanıtını kontrol edin.')
      return
    }

    auth.login(token)
    router.push('/flights')
  } catch (error) {
    console.error('Login hatası:', error)
    alert('Giriş başarısız! Lütfen bilgileri kontrol edin.')
  } finally {
    loading.value = false // ✅ Buton tekrar aktif
  }
}

</script>

<template>
  <div class="login-container">
    <el-form @submit.prevent="handleLogin" label-width="100px" class="login-form">
      <el-form-item label="Username">
        <el-input v-model="userName" placeholder="Enter username" />
      </el-form-item>

      <el-form-item label="Password">
        <el-input type="password" v-model="password" placeholder="Enter password" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleLogin" :loading="loading">Login</el-button>
      </el-form-item>

      <!-- Kayıt linkini buraya taşıdık -->
      <div class="register-link">
        Hesabın yok mu? <router-link to="/register">Kayıt Ol</router-link>
      </div>
    </el-form>
  </div>
</template>

<style scoped>
.login-container {
  margin-top: 40px;
  display: flex;
  justify-content: center;
}

.login-form {
  width: 400px;
  padding: 25px;
  border: 1px solid #ddd;
  border-radius: 12px;
  background-color: #fafafa;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.register-link {
  margin-top: 15px;
  text-align: center;
  font-size: 14px;
  color: #555;
  font-family: 'Arial', sans-serif;
}

.register-link a {
  color: #0066cc;
  font-weight: 500;
  text-decoration: none;
  margin-left: 5px;
  transition: 0.2s all;
}

.register-link a:hover {
  text-decoration: underline;
  color: #004a99;
}
</style>
