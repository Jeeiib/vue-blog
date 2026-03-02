<script setup>
import AppNavigation from '@/components/AppNavigation.vue'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
    <AppNavigation />
    <main class="max-w-4xl mx-auto px-4 pt-24 pb-12">
      <router-view />
    </main>
  </div>
</template>
