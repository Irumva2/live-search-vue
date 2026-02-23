import { createRouter, createWebHistory } from 'vue-router'
// Ensure these paths match your folder structure exactly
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
  // This is the 404 wildcard route required by your assignment
  { 
    path: '/:pathMatch(.*)*', 
    component: Home // Or a dedicated NotFound component if you make one
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router