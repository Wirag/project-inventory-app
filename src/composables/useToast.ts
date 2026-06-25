import { ref } from 'vue'

type Toast = {
  id: number
  message: string
  type: 'success' | 'danger'
}

const toasts = ref<Toast[]>([])

let nextId = 1

function showToast(message: string, type: 'success' | 'danger' = 'success') {
  const toast: Toast = { id: nextId++, message, type }
  toasts.value.push(toast)

  setTimeout(() => {
    toasts.value = toasts.value.filter((item) => item.id !== toast.id)
  }, 3000)
}

export function useToast() {
  return {
    toasts,
    showToast,
  }
}
