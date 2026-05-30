import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import GameList from '../views/GameList.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/games', component: GameList },  
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router