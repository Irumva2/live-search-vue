import Home from '../components/Home.vue'
import User from '../components/User.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/user/:id', component: User },
  // Required 404 wildcard
  { path: '/:pathMatch(.*)*', component: Home }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router // Make sure this line exists!