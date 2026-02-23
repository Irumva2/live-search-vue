import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import User from '../components/User.vue'

const routes = [
  { 
    path: '/', 
    name: 'Home',
    component: Home 
  },
  { 
    path: '/user/:id', 
    name: 'User',
    component: User 
  },
  { 
    // This solves the 404 wildcard requirement from your homework
    path: '/:pathMatch(.*)*', 
    component: Home 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router