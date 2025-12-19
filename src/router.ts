import { createRouter, createWebHistory } from 'vue-router'
import UserComponent from './components/UserComponent.vue'

const routes = [
  { path: '/createUser', name: 'newUser', component: UserComponent },
  { path: '/editUser', name: 'editUser', component: UserComponent },
  { path: '/deleteUser', name: 'deleteUser', component: UserComponent },
  { path: '/showUsers', name: 'showUsers', component: UserComponent },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
