import { createRouter, createWebHistory } from 'vue-router'
import CareerGameView from '../views/CareerGameView.vue'
import CareerSetupView from '../views/CareerSetupView.vue'
import HomeView from '../views/HomeView.vue'
import LeagueGameView from '../views/LeagueGameView.vue'
import SportView from '../views/SportView.vue'
import SportsView from '../views/SportsView.vue'
import { LEAGUES } from '../data/leagues.js'
import { SPORTS } from '../data/sports.js'
import { isResumable, useGameStore } from '../store/gameStore.js'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/parcours', name: 'career', component: CareerSetupView },
  {
    path: '/parcours/partie',
    name: 'career-game',
    component: CareerGameView,
    beforeEnter: () => isResumable(useGameStore().career) || { name: 'career' },
  },
  { path: '/trouve-les-tous', name: 'sports', component: SportsView },
  {
    path: '/trouve-les-tous/:id',
    name: 'sport',
    component: SportView,
    props: true,
    beforeEnter: (to) => SPORTS.some((sport) => sport.id === to.params.id) || { name: 'sports' },
  },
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
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
