import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import ContactList from './components/ContactList.vue'
import ContactDetail from './components/ContactDetail.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: ContactList
  },
  {
    path: '/contact/:id',
    name: 'ContactDetail',
    component: ContactDetail
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App)
  .use(router)
  .mount('#app')