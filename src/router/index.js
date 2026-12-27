import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LeagueGameView from '../views/LeagueGameView.vue'
import { LEAGUES } from '../data/leagues.js'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  {
    path: '/league/:id',
    name: 'league',
    component: LeagueGameView,
    props: true,
    beforeEnter: (to) => LEAGUES.some((league) => league.id === to.params.id) || { name: 'home' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

if (import.meta.env.DEV) {
  routes.unshift({ path: '/dev', name: 'dev', component: () => import('../views/DevView.vue') })
}

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
