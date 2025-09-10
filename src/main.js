import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router' // Router'ı mount'tan önce import et
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia() // 🔥 Pinia örneğini oluştur
app.use(pinia)
app.use(ElementPlus)
app.use(router)
app.mount('#app')
