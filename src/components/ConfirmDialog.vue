<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  message: { type: String, default: 'Êtes-vous sûr ?' }
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Transition name="fade">
    <div v-if="visible" class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div class="border border-white/10 bg-ink p-8 max-w-sm mx-4 animate-fade-up">
        <p class="text-red text-[10px] font-bold uppercase tracking-[0.3em] mb-3">Confirmation</p>
        <p class="text-paper font-serif text-lg mb-8">{{ message }}</p>
        <div class="flex gap-4 justify-end">
          <button
            @click="$emit('cancel')"
            class="text-muted hover:text-paper text-xs uppercase tracking-[0.15em] border border-white/10 px-5 py-2.5 hover:border-white/30 transition-all"
          >
            Annuler
          </button>
          <button
            @click="$emit('confirm')"
            class="bg-red hover:bg-red-light text-white text-xs uppercase tracking-[0.15em] px-5 py-2.5 transition-colors"
          >
            Confirmer
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
