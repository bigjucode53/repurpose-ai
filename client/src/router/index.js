import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/login', name: 'Login', component: () => import('../views/LoginView.vue'), meta: { guest: true } },
  { path: '/register', name: 'Register', component: () => import('../views/RegisterView.vue'), meta: { guest: true } },
  { path: '/', name: 'Dashboard', component: () => import('../views/DashboardView.vue'), meta: { auth: true } },
  { path: '/new', name: 'NewContent', component: () => import('../views/NewContentView.vue'), meta: { auth: true } },
  { path: '/result/:id', name: 'Result', component: () => import('../views/ResultView.vue'), meta: { auth: true } },
  { path: '/history/:id', name: 'HistoryDetail', component: () => import('../views/HistoryDetailView.vue'), meta: { auth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  if (to.meta.auth && !authStore.isAuthenticated) return next('/login')
  if (to.meta.guest && authStore.isAuthenticated) return next('/')
  next()
})

export default router
