import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ListaPost from '@/components/ListaPost.vue'
import PostBlog from '@/components/PostBlog.vue'
import ComentariosPost from '@/components/ComentariosPost.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/postagens',
    name: 'ListaPost',
    component: ListaPost
   },
  {
    path: '/postagens/:id',
    name: 'PostBlog',
    component: PostBlog,
    props: true
   },
  {
    path: '/postagens/comentarios',
    name: 'Comentarios',
    component: ComentariosPost,
   },

]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
