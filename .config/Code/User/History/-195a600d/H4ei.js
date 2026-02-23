import { createApp } from 'vue'
import './style.css'
import App from './App.vue'


const route = createRouter
({
        history: createWebhistory(),
        routes: [
            {
                path: "/",
                name: "Home",
                component: Home
            }
        ]
})
const app = createApp(App)
app.mount('#app')