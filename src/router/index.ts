import { createRouter, createWebHistory } from 'vue-router'
import ProjectForm from '../components/ProjectForm.vue'
import ProjectList from '../components/ProjectList.vue'

const routes = [
  {
    path: '/projects',
    name: 'projects',
    component: ProjectList,
  },
  {
    path: '/projects/new',
    name: 'new-project',
    component: ProjectForm,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
