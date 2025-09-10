<template>
  <div class="register-container">
    <h2>Kayıt Ol</h2>
    <form @submit.prevent="handleRegister">
      <input v-model="userName" placeholder="Kullanıcı Adı" />
      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Şifre" />
      <button type="submit">Kayıt Ol</button>
    </form>
    <p>
      Zaten hesabın var mı?
      <router-link to="/login">Giriş Yap</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const userName = ref('')
const email = ref('')
const password = ref('')
const router = useRouter()

const handleRegister = async () => {
  try {
    await axios.post('http://localhost:8085/api/user/register', {
      userName: userName.value,
      email: email.value,
      password: password.value,
      roles: ['ROLE_USER']
    })
    alert('Kayıt başarılı')
    router.push('/login')
  } catch (err) {
    alert('Kayıt başarısız')
  }
}
</script>

<style>
.register-container {
  max-width: 400px;
  margin: 80px auto;
  padding: 30px 25px;
  border-radius: 12px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  font-family: 'Arial', sans-serif;
}

.register-container h2 {
  margin-bottom: 25px;
  color: #333;
}

.register-container form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.register-container input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 15px;
  transition: 0.3s all;
}

.register-container input:focus {
  border-color: #0066cc;
  box-shadow: 0 0 5px rgba(0, 102, 204, 0.3);
  outline: none;
}

.register-container button {
  padding: 10px 15px;
  border-radius: 8px;
  border: none;
  background-color: #0066cc;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s all;
}

.register-container button:hover {
  background-color: #004a99;
}

.register-container p {
  margin-top: 20px;
  font-size: 14px;
  color: #555;
}

.register-container p a {
  color: #0066cc;
  text-decoration: none;
  font-weight: 500;
  margin-left: 5px;
}

.register-container p a:hover {
  text-decoration: underline;
}
</style>
