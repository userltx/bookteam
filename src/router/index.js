import { createRouter, createWebHistory } from 'vue-router'
import Authorization from '@/views/Authorization.vue'
import Main from '@/views/Main.vue'
import Friends from '@/views/Friends.vue'
import Profile from '@/views/Profile.vue'
import Friend from '@/views/Friend.vue'
import Book from '@/views/Book.vue'

const routes = [
  {
    path: '/login',
    name: 'Authorization',
    component: Authorization
  },
  {
    path: '/',
    name: 'Main',
    component: Main
  },
  {
    path: '/friends',
    name: 'Friends',
    component: Friends
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  },
  {
    path: '/friend/:uid',
    name: 'Friend',
    component: Friend,
    props: true
  },
  {
    path: '/book/:id',
    name: 'Book',
    component: Book,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
