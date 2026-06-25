import { computed, onMounted, ref } from 'vue'
import type { Project } from '../service/localstorage.service'
import {
  addProject,
  loadProjects,
  removeProjectById,
  updateProject,
} from '../service/localstorage.service'

export function useProjectStorage() {
  const projects = ref<Project[]>([])

  onMounted(() => {
    projects.value = loadProjects()
  })

  const projectCount = computed(() => projects.value.length)

  function refreshProjects() {
    projects.value = loadProjects()
  }

  function createProject(project: Project) {
    addProject(project)
    refreshProjects()
  }

  function editProject(project: Project) {
    updateProject(project)
    refreshProjects()
  }

  function deleteProject(id: number) {
    removeProjectById(id)
    refreshProjects()
  }

  return {
    projects,
    projectCount,
    createProject,
    editProject,
    deleteProject,
    refreshProjects,
  }
}
