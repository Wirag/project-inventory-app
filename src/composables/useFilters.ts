import { computed, ref, isRef, type Ref } from 'vue'
import type { Project } from '../service/localstorage.service'

type ProjectSource = Project[] | Ref<Project[]> | (() => Project[])

export function useFilters(projects: ProjectSource) {
  const searchTerm = ref('')

  const getProjects = () => {
    if (typeof projects === 'function') {
      return projects()
    }

    return isRef(projects) ? projects.value : projects
  }

  const filteredProjects = computed(() => {
    const term = searchTerm.value.trim().toLowerCase()
    const source = getProjects() ?? []

    if (!term) {
      return source
    }

    return source.filter((project) => project.name.toLowerCase().includes(term))
  })

  return {
    searchTerm,
    filteredProjects,
  }
}
