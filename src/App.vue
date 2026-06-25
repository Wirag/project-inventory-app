<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import { useToast } from './composables/useToast'

const { toasts } = useToast()
</script>

<template>
  <div class="container py-3 py-md-4">
    <NavBar />
    <router-view />

    <div class="toast-container position-fixed bottom-0 end-0 p-2 p-md-3">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast show"
        :class="toast.type === 'success' ? 'bg-success text-white' : 'bg-danger text-white'"
      >
        <div class="toast-body">{{ toast.message }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 960px;
  width: 100%;
}
</style>
