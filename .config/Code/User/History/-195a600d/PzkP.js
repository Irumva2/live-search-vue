import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebhistory } from "vue-router"
import Home from "./components/Home.ve"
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