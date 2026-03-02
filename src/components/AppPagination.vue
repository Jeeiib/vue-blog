<script setup>
import { computed } from 'vue'

const props = defineProps({
  totalItems: { type: Number, required: true },
  itemsPerPage: { type: Number, default: 3 },
  currentPage: { type: Number, default: 1 }
})

const emit = defineEmits(['update:currentPage'])

const totalPages = computed(() => Math.ceil(props.totalItems / props.itemsPerPage))

function goTo(page) {
  if (page >= 1 && page <= totalPages.value) {
    emit('update:currentPage', page)
  }
}
</script>

<template>
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-1 mt-12 pt-8 border-t border-white/5">
    <button
      @click="goTo(currentPage - 1)"
      :disabled="currentPage === 1"
      class="text-muted hover:text-paper text-xs uppercase tracking-[0.2em] px-4 py-2 transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
    >
      &larr; Préc.
    </button>

    <div class="flex items-center gap-1 mx-4">
      <button
        v-for="page in totalPages"
        :key="page"
        @click="goTo(page)"
        :class="[
          'w-9 h-9 flex items-center justify-center text-sm font-serif transition-all duration-200',
          page === currentPage
            ? 'bg-red text-white font-bold'
            : 'text-muted hover:text-paper border border-transparent hover:border-white/10'
        ]"
      >
        {{ page }}
      </button>
    </div>

    <button
      @click="goTo(currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="text-muted hover:text-paper text-xs uppercase tracking-[0.2em] px-4 py-2 transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
    >
      Suiv. &rarr;
    </button>
  </div>
</template>
