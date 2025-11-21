import { createRouter, createWebHistory } from 'vue-router'
import Home from '../view/Home.vue'
import  Dati from '../view/dati.vue'

const routes = [
    { path: '/', component: Home  },
    { path: '/dati', component: Dati, meta: { showNavbar: true }  },
  ]


const router = createRouter({
    history: createWebHistory(),
    routes,
  })
  
  export default router