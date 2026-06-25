import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import ProjectList from '../components/ProjectList.vue'
import { useProjectsStore } from '../stores/projects'
import type { Project } from '../service/localstorage.service'

function seedProjects(projects: Project[]) {
  localStorage.setItem('projects', JSON.stringify(projects))
}

describe('ProjectList', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders projects and filters them by search term', async () => {
    seedProjects([
      {
        id: 1,
        name: 'Alpha Project',
        description: 'First project',
        startDate: '2026-01-01',
        budget: 100,
      },
      {
        id: 2,
        name: 'Beta Project',
        description: 'Second project',
        startDate: '2026-02-01',
        budget: 200,
      },
    ])

    const wrapper = mount(ProjectList)
    await nextTick()

    expect(wrapper.text()).toContain('Alpha Project')
    expect(wrapper.text()).toContain('Beta Project')

    await wrapper.get('input[type="text"]').setValue('beta')
    await nextTick()

    expect(wrapper.text()).toContain('Beta Project')
    expect(wrapper.text()).not.toContain('Alpha Project')
  })

  it('opens the edit modal and removes a project', async () => {
    const project: Project = {
      id: 3,
      name: 'Gamma Project',
      description: 'Third project',
      startDate: '2026-03-01',
      budget: 300,
    }

    seedProjects([project])

    const wrapper = mount(ProjectList)
    await nextTick()

    await wrapper.get('button.btn-outline-primary').trigger('click')
    await nextTick()

    expect(wrapper.text()).toContain('Projekt módosítása')

    const store = useProjectsStore()
    expect(store.projectCount).toBe(1)

    await wrapper.get('button.btn-danger').trigger('click')
    await nextTick()

    expect(store.projectCount).toBe(0)
    expect(wrapper.text()).toContain('Nincsenek projektek.')
  })
})
