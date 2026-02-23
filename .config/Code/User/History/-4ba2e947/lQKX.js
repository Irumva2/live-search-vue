import { createRouter, createWebHistory } from 'vue-router'
import Home from '../Home.vue'
import User from '../User.vue'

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
    path: '/:pathMatch(.*)*',
    component: {
      template: '<h2>404 - Page Not Found</h2>'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router