import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // This must point to your router/index.js

const app = createApp(App)

// This line connects the router to your app
app.use(router) 

app.mount('#app')
