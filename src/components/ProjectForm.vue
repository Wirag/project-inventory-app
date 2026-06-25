<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Project } from '../service/localstorage.service'
import { useToast, useValidation } from '../composables'
import { useProjectsStore } from '../stores/projects'

const props = withDefaults(
  defineProps<{
    mode?: 'create' | 'edit'
    project?: Project | null
  }>(),
  {
    mode: 'create',
    project: null,
  },
)

const emit = defineEmits<{
  (e: 'save', project: Project): void
  (e: 'cancel'): void
}>()

const form = ref({
  name: '',
  description: '',
  startDate: '',
  budget: '',
})

const { errors, validateProjectForm } = useValidation()
const { showToast } = useToast()
const projectsStore = useProjectsStore()

function resetForm() {
  form.value = {
    name: '',
    description: '',
    startDate: '',
    budget: '',
  }
}

function fillFormFromProject(project: Project | null) {
  if (!project) {
    resetForm()
    return
  }

  form.value = {
    name: project.name,
    description: project.description,
    startDate: project.startDate,
    budget: String(project.budget),
  }
}

watch(
  () => props.project,
  (value) => {
    fillFormFromProject(value)
  },
  { immediate: true },
)

function submitForm() {
  if (validateProjectForm(form.value.name, form.value.budget)) {
    const project: Project = {
      id: props.mode === 'edit' && props.project ? props.project.id : Date.now(),
      name: form.value.name.trim(),
      description: form.value.description.trim(),
      startDate: form.value.startDate,
      budget: Number(form.value.budget),
    }

    if (props.mode === 'edit') {
      emit('save', project)
      return
    }

    projectsStore.create(project)
    showToast('Projekt sikeresen mentve!', 'success')
    resetForm()
  }
}
</script>

<template>
  <form class="card shadow-sm p-3 p-md-4 mx-auto" style="max-width: 36rem" @submit.prevent="submitForm">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="h4 mb-0">
        {{ props.mode === 'edit' ? 'Projekt módosítása' : 'Új projekt hozzáadása' }}
      </h2>
    </div>

    <div class="mb-3">
      <label class="form-label">Projekt neve</label>
      <input v-model="form.name" type="text" class="form-control" />
    </div>

    <div class="mb-3">
      <label class="form-label">Leírás</label>
      <textarea v-model="form.description" class="form-control" rows="3" />
    </div>

    <div class="mb-3">
      <label class="form-label">Kezdési dátum</label>
      <input v-model="form.startDate" type="date" class="form-control" />
    </div>

    <div class="mb-3">
      <label class="form-label">Költségvetés</label>
      <input v-model="form.budget" type="number" min="0" step="0.01" class="form-control" />
    </div>

    <div class="d-flex flex-column flex-sm-row gap-2">
      <button type="submit" class="btn btn-primary">Mentés</button>
      <button v-if="props.mode === 'edit'" type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
        Mégse
      </button>
    </div>

    <ul v-if="errors.length" class="alert alert-danger mt-3 mb-0">
      <li v-for="(error, index) in errors" :key="index">{{ error }}</li>
    </ul>
  </form>
</template>

<style scoped></style>
