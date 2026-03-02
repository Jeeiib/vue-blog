<script setup>
const model = defineModel({ type: String, default: '' })
</script>

<template>
  <div class="relative group">
    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-red transition-colors">
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
    <input
      v-model="model"
      type="text"
      placeholder="Rechercher dans les archives..."
      class="w-full bg-transparent border-0 border-b border-white/10 text-paper pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-red placeholder:text-muted/50 transition-colors font-sans"
    />
  </div>
</template>
