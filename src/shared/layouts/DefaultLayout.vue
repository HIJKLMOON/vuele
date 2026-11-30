<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar__brand">
        <RouterLink to="/">VueLe</RouterLink>
      </div>

      <nav class="sidebar__nav">
        <RouterLink :to="{ name: 'book' }">Friend</RouterLink>
        <RouterLink :to="{ name: 'setting' }">Setting</RouterLink>
      </nav>
    </aside>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style src="@/shared/layouts/DefaultLayout.css"></style>
