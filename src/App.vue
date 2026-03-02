<script setup>
import AppNavigation from '@/components/AppNavigation.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
    <AppNavigation />
    <main class="flex-1 max-w-4xl w-full mx-auto px-4 pt-24 pb-12">
      <router-view v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </router-view>
    </main>
    <footer class="text-center py-6 text-slate-500 text-sm">
      Vue Blog 2026
    </footer>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
