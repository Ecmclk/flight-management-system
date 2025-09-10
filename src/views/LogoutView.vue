<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

onMounted(() => {
  auth.logout()
})
</script>

<template>
  <div style="margin-top: 50px; text-align: center;">
    <el-spin tip="Logging out..."></el-spin>
    <p>Çıkış yapılıyor...</p>
  </div>
</template>
