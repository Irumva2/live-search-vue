import { createApp } from 'vue'
import './style.css'
import App from './components/App.vue'
import { createRouter, createWebHistory } from "vue-router"
import Home from "./components/Home.vue"
import Gameboard from "./components/Gameboard.vue"
const routes = [
    {
        path: "/home",
        component: Home

    },
    {
        path: "/Gameboard",
        component: Gameboard
    }
]
const app = createApp(App)
app.use(createRouter({
    routes,
    history: createWebHistory()
}))
app.mount('#app')