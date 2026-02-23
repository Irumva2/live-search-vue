import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import User from '../components/User.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/user/:id', component: User },
  // 404 Wildcard route (as requested in your homework)
  { path: '/:pathMatch(.*)*', component: () => import('../components/Home.vue') } 
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router