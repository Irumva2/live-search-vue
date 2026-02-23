import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
const route = createRouter
({
        history: createWebhistory(),
        routes: [
            {
                path: "/",
            }
        ]
})
const app = createApp(App)
app.mount('#app')