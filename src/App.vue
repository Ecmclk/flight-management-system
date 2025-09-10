<script setup>
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

</script>

<template>
 <div id="app">
    <el-menu :default-active="$route.path" router mode="horizontal" class="custom-menu">
      <el-menu-item v-if="auth.isLoggedIn" index="/flights">
        <router-link to="/flights" class="menu-link">View Flights</router-link>
      </el-menu-item>

      <el-menu-item v-if="auth.isLoggedIn" index="/form">
        <router-link to="/form" class="menu-link">Save Flight</router-link>
      </el-menu-item>

      <el-menu-item v-else index="/login">
        <router-link to="/login" class="menu-link">Login</router-link>
      </el-menu-item>

      <el-menu-item v-if="auth.isLoggedIn" index="/logout">
        <router-link to="/logout" class="menu-link">Logout</router-link>
      </el-menu-item>

    </el-menu>
       <router-view />
  </div>

</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

.custom-menu {
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
}

.custom-menu .el-menu-item {
  color: #333;
  font-weight: 500;
  transition: background-color 0.3s ease, color 0.3s ease;
  padding: 0 20px;
}

.custom-menu .el-menu-item:hover {
  background-color: #f0f8ff;
  color: #0066cc;
}

.custom-menu .el-menu-item.is-active {
  background-color: #e6f0ff;
  color: #0066cc;
  font-weight: bold;
  box-shadow: 0 0 6px rgba(57, 156, 255, 0.3);
}

.menu-link {
  font-size: 17px;
  font-family: Arial, Helvetica, sans-serif;
  font-weight: 600;
  color:#515758 !important;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
}

.el-menu-item .menu-link:hover {
  color: #0066cc !important;
}

.el-menu-item.is-active .menu-link {
  color: #0066cc !important;
}

.login-container {
  margin-top: 40px;
  display: flex;
  justify-content: center;
}

.login-form {
  width: 400px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
  background-color: #fafafa;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>
