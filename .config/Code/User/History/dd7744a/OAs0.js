import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // This imports the router instance from router/index.js

const app = createApp(App)

app.use(router) // This is the crucial line you might be missing!

app.mount('#app')
