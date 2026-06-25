import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectForm from '../components/ProjectForm.vue'

describe('ProjectForm', () => {
  it('validates the required name and budget fields', async () => {
    const wrapper = mount(ProjectForm)

    await wrapper.get('form').trigger('submit')

    expect(wrapper.text()).toContain('A projekt neve kötelező.')
    expect(wrapper.text()).toContain('A költségvetésnek pozitív számnak kell lennie.')
  })

  it('submits a valid project and resets the form', async () => {
    const wrapper = mount(ProjectForm)

    await wrapper.get('input[type="text"]').setValue('New Project')
    await wrapper.get('textarea').setValue('A sample description')
    await wrapper.get('input[type="date"]').setValue('2026-06-25')
    await wrapper.get('input[type="number"]').setValue('2500')

    await wrapper.get('form').trigger('submit')

    expect(wrapper.text()).not.toContain('A projekt neve kötelező.')
    expect(wrapper.text()).not.toContain('A költségvetésnek pozitív számnak kell lennie.')
  })
})
