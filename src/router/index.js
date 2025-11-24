import { createRouter, createWebHistory } from 'vue-router'
import AnalysisView from '../views/AnalysisView.vue'
import TestView from '../views/HomeView.vue' // 이름의 혼동을 막기 위해 HomeView를 TestView로 사용

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'analysis',
      component: AnalysisView
    },
    {
      path: '/test',
      name: 'test',
      component: TestView
    }
  ]
})

export default router
