import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebhistory } from "vue-router"
import Gameboard from "./components/.Gameboard.vue"
const route = createRouter
({
        history: createWebhistory(),
        routes: [
            {
                path:"/home",
                
                
            }
        ]
})
const app = createApp(App)
app.mount('#app')