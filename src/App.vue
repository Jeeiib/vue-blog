<script setup>
import AppNavigation from '@/components/AppNavigation.vue'
</script>

<template>
  <div class="grain min-h-screen flex flex-col bg-ink">
    <AppNavigation />

    <main class="flex-1 w-full max-w-5xl mx-auto px-6 md:px-10 pt-8 pb-16">
      <router-view v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </router-view>
    </main>

    <footer class="border-t border-white/5">
      <div class="max-w-5xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="font-serif text-sm text-muted tracking-wide">Le Monde Parodique &copy; 2026</p>
        <p class="text-xs text-muted/60 italic">&laquo; L'information, avec le sérieux qu'elle mérite &raquo;</p>
      </div>
    </footer>
  </div>
</template>
