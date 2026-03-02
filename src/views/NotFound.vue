<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <div class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-12">
      <h1 class="text-8xl font-bold text-violet-400 mb-4">404</h1>
      <p class="text-2xl text-white mb-2">Page non trouvée</p>
      <p class="text-slate-400 mb-8">Cette page a disparu, un peu comme la stabilité géopolitique mondiale.</p>
      <button
        @click="router.push('/')"
        class="bg-violet-600 hover:bg-violet-500 text-white rounded-xl px-6 py-3 transition-colors"
      >
        Retour à l'accueil
      </button>
    </div>
  </div>
</template>
