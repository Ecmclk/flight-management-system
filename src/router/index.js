import { createRouter, createWebHistory } from 'vue-router'
import FlightForm from '@/components/FlightForm.vue'
import FlightsView from '@/views/FlightsView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import LogoutView from '@/views/LogoutView.vue'
const routes = [
  {
    path: '/',
    redirect: '/login' // ilk açılışta login'e yönlendir
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { requiresAuth: false }
  },

  {
    path: '/form',
    name: 'Form',
    component: FlightForm,
    meta: { requiresAuth: true }
  },
  {
    path: '/flights',
    name: 'Flights',
    component: FlightsView,
    meta: { requiresAuth: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterView, // henüz yoksa yorum satırı
    meta: { requiresAuth: false }
  },
  {
    path: '/logout',
    name: 'Logout',
    component: LogoutView,
    meta: { requiresAuth: true }
  }

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 🛡️ Token kontrolü: login/register dışındaki sayfalara erişim için
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router
