<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  message: { type: String, default: 'Êtes-vous sûr ?' }
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div v-if="visible" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    <div class="bg-slate-800 border border-white/20 rounded-2xl p-6 max-w-sm mx-4">
      <p class="text-white mb-6">{{ message }}</p>
      <div class="flex gap-3 justify-end">
        <button
          @click="$emit('cancel')"
          class="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2 border border-white/20 transition-colors"
        >
          Annuler
        </button>
        <button
          @click="$emit('confirm')"
          class="bg-rose-600/80 hover:bg-rose-500 text-white rounded-xl px-4 py-2 transition-colors"
        >
          Confirmer
        </button>
      </div>
    </div>
  </div>
</template>
