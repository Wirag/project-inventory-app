import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useFilters } from '../composables/useFilters'
import type { Project } from '../service/localstorage.service'

describe('useFilters', () => {
  it('returns projects from a plain array input', () => {
    const projects: Project[] = [
      {
        id: 1,
        name: 'Alpha',
        description: '',
        startDate: '2026-01-01',
        budget: 100,
      },
    ]

    const { filteredProjects } = useFilters(projects)

    expect(filteredProjects.value).toHaveLength(1)
    const firstProject = filteredProjects.value[0]
    expect(firstProject?.name).toBe('Alpha')
  })

  it('filters projects from a ref input', () => {
    const projects = ref<Project[]>([
      {
        id: 2,
        name: 'Beta',
        description: '',
        startDate: '2026-01-01',
        budget: 100,
      },
    ])

    const { filteredProjects, searchTerm } = useFilters(projects)
    searchTerm.value = 'bet'

    expect(filteredProjects.value).toHaveLength(1)
    const firstProject = filteredProjects.value[0]
    expect(firstProject?.name).toBe('Beta')
  })

  it('tracks updates from a getter source', () => {
    const projects = ref<Project[]>([])

    const { filteredProjects, searchTerm } = useFilters(() => projects.value)
    searchTerm.value = 'alpha'

    expect(filteredProjects.value).toHaveLength(0)

    projects.value = [
      {
        id: 3,
        name: 'Alpha',
        description: '',
        startDate: '2026-01-01',
        budget: 100,
      },
    ]

    expect(filteredProjects.value).toHaveLength(1)
    const firstProject = filteredProjects.value[0]
    expect(firstProject?.name).toBe('Alpha')
  })
})
