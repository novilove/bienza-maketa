import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TeamView from '../views/TeamView.vue'
import LocationView from '../views/LocationView.vue'
import ServicesDetailView from '../views/ServicesDetailView.vue'
import CalendarView from '../views/CalendarView.vue'
import UserInfoView from '../views/UserInfoView.vue'
import EspecialidadesView from '../views/EspecialidadesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/nuestro-equipo',
      name: 'team',
      component: TeamView,
    },
    {
      path: '/sucursal',
      name: 'location',
      component: LocationView,
    },
    {
      path: '/servicios',
      name: 'services',
      component: ServicesDetailView,
    },

    {
      path: '/calendar',
      name: 'calendar',
      component: CalendarView,
    },
    {
      path: '/calendar/user',
      name: 'userInfo',
      component: UserInfoView,
    },

    {
      path: '/especialidades',
      name: 'especialidades',
      component: EspecialidadesView,
    },
  ],
})

export default router
