<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[65vh] text-center animate-fade-up">
    <p class="font-serif text-[12rem] sm:text-[16rem] font-black leading-none text-white/[0.03] select-none">
      404
    </p>
    <div class="-mt-24 sm:-mt-32 relative">
      <h1 class="font-serif text-4xl sm:text-5xl font-bold text-paper mb-3">Page introuvable</h1>
      <p class="text-muted text-sm max-w-md mx-auto mb-8 italic">
        Cette page a disparu des radars, un peu comme la stabilité géopolitique mondiale.
        Nos correspondants sont sur le terrain.
      </p>
      <button
        @click="router.push('/')"
        class="bg-red hover:bg-red-light text-white text-xs uppercase tracking-[0.2em] px-6 py-3 transition-colors"
      >
        Retour aux dépêches
      </button>
    </div>
  </div>
</template>
