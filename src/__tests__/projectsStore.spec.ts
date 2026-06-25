import { describe, it, expect, beforeEach } from 'vitest'
import { useProjectsStore } from '../stores/projects'
import type { Project } from '../service/localstorage.service'

describe('projects store', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('loads projects from localStorage', () => {
    const project: Project = {
      id: 1,
      name: 'Alpha',
      description: 'Demo',
      startDate: '2026-01-01',
      budget: 100,
    }

    localStorage.setItem('projects', JSON.stringify([project]))

    const store = useProjectsStore()
    store.load()

    expect(store.projects).toHaveLength(1)
    expect(store.projects[0]?.name).toBe('Alpha')
  })

  it('creates and removes a project', () => {
    const store = useProjectsStore()
    const project: Project = {
      id: 2,
      name: 'Beta',
      description: 'Demo',
      startDate: '2026-01-01',
      budget: 250,
    }

    store.create(project)
    expect(store.projectCount).toBe(1)

    store.remove(project.id)
    expect(store.projectCount).toBe(0)
  })
})
