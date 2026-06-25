import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Project } from '../service/localstorage.service'
import {
  addProject,
  loadProjects,
  removeProjectById,
  updateProject,
} from '../service/localstorage.service'

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref<Project[]>([])

  const projectCount = computed(() => projects?.value?.length ?? 0)

  function load() {
    projects.value = loadProjects()
  }

  function create(project: Project) {
    addProject(project)
    load()
  }

  function edit(project: Project) {
    updateProject(project)
    load()
  }

  function remove(id: number) {
    removeProjectById(id)
    load()
  }

  return {
    projects,
    projectCount,
    load,
    create,
    edit,
    remove,
  }
})
