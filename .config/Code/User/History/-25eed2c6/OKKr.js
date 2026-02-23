import { createApp } from 'vue'
import './style.css'
import App from './pages/App.vue'
import {createRouter, createWebHistory} from "vue-router"
import home from './pages/home.vue'
import info from './pages/info.vue'
import signup from './pages/signup.vue'
import Login from './pages/login.vue'
import notfound from "./pages/notfound.vue"
const routes = [
    {
        path: "/home",
         component:home
    }, {
        path:"/info",
        component:info
    },{
        path:"/signup",
        component:signup
    },{
        path:"/login",
        component:Login
    },{
        path:"/:pathMatch(.*)*",
        component:notfound
    }
]
const app=createApp(App)
app.use(createRouter({
    routes,
    history:createWebHistory()
}))
app.mount("#app")