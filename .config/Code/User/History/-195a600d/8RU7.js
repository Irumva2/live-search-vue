import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebhistory } from "vue-router"
import Home from "./components/Home.vue"
import Gameboard from "./components/.Gameboard.vue"
const route = createRouter
({
        history: createWebHistory(),
        routes: [
            {
                path:"/home",
                component: Home
                
            },
            {
                path:"/gameboard",
                component: Gameboard
            }
        ]
})
const app = createApp(App)
app.use(createRouter({
        history: createWebHistory(),
        routes: [
            {
                path:"/home",
                component: Home
                
            },
            {
                path:"/gameboard",
                component: Gameboard
            }
        ]
}))
app.mount('#app')