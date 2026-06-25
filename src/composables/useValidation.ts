import { ref } from 'vue'
import { isValidBudget } from '../utils'

export function useValidation() {
  const errors = ref<string[]>([])

  function validateProjectForm(name: string, budget: string | number) {
    errors.value = []

    if (!name.trim()) {
      errors.value.push('A projekt neve kötelező.')
    }

    if (!isValidBudget(budget)) {
      errors.value.push('A költségvetésnek pozitív számnak kell lennie.')
    }

    return errors.value.length === 0
  }

  return {
    errors,
    validateProjectForm,
  }
}
