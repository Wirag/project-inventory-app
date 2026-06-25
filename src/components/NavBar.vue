<script setup lang="ts"></script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light rounded shadow-sm mb-3 mb-md-4 px-2 px-md-3">
    <div class="container-fluid">
      <span class="navbar-brand fw-bold">Project Inventory</span>
      <div class="navbar-nav ms-auto flex-row flex-wrap gap-2">
        <router-link class="nav-link px-2" to="/projects">Projektek Listája</router-link>
        <router-link class="nav-link px-2" to="/projects/new">Új Projekt Hozzáadása</router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>
