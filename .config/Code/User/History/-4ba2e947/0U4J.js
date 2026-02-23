import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import User from '../components/User.vue'

const routes = [
  { 
    path: '/', 
    component: Home 
  },
  { 
    path: '/user/:id', 
    component: User 
  },
  { 
    // Wildcard 404 route required by assignment
    path: '/:pathMatch(.*)*', 
    component: Home 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router