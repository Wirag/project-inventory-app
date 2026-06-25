<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Project } from '../service/localstorage.service'
import { useFilters, useToast } from '../composables'
import ProjectForm from './ProjectForm.vue'
import { formatBudget, formatDate } from '../utils'
import { useProjectsStore } from '../stores/projects'

const projectsStore = useProjectsStore()
const { showToast } = useToast()
const showEditModal = ref(false)
const selectedProject = ref<Project | null>(null)
const { searchTerm, filteredProjects } = useFilters(() => projectsStore.projects)

onMounted(() => {
  projectsStore.load()
})

function removeProject(id: number) {
  projectsStore.remove(id)
  showToast('Projekt törölve.', 'danger')
}

function openEditModal(project: Project) {
  selectedProject.value = { ...project }
  showEditModal.value = true
}

function closeEditModal() {
  showEditModal.value = false
  selectedProject.value = null
}

function handleProjectSave(project: Project) {
  projectsStore.edit(project)
  showToast('Projekt módosítva.', 'success')
  closeEditModal()
}
</script>

<template>
  <section class="card shadow-sm p-3 p-md-4">
    <div
      class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 gap-2"
    >
      <h2 class="h4 mb-0">Projektek listája</h2>
      <span v-if="projectsStore.projectCount > 0" class="badge bg-primary"
        >Összesen {{ projectsStore.projectCount }} projekt</span
      >
    </div>

    <div class="mb-3">
      <input
        v-model="searchTerm"
        type="text"
        class="form-control"
        placeholder="Keresés projekt név alapján"
      />
    </div>

    <div v-if="filteredProjects?.length" class="table-responsive">
      <table class="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Név</th>
            <th>Leírás</th>
            <th>Kezdési dátum</th>
            <th>Költségvetés</th>
            <th>Műveletek</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="project in filteredProjects" :key="project.id">
            <td>{{ project.name }}</td>
            <td>{{ project.description }}</td>
            <td>{{ formatDate(project.startDate) }}</td>
            <td>{{ formatBudget(project.budget) }}</td>
            <td>
              <button
                type="button"
                class="btn btn-sm btn-outline-primary me-2"
                @click="openEditModal(project)"
              >
                Módosítás
              </button>
              <button
                type="button"
                class="btn btn-sm btn-danger"
                @click="removeProject(project.id)"
              >
                Törlés
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p v-else class="text-muted mb-0">Nincsenek projektek.</p>

    <div v-if="showEditModal" class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0">
          <div class="modal-body p-0">
            <ProjectForm
              :mode="'edit'"
              :project="selectedProject"
              @save="handleProjectSave"
              @cancel="closeEditModal"
            />
          </div>
        </div>
      </div>
    </div>
    <div v-if="showEditModal" class="modal-backdrop fade show"></div>
  </section>
</template>

<style scoped></style>
