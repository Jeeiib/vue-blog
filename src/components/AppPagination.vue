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
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-8">
    <button
      @click="goTo(currentPage - 1)"
      :disabled="currentPage === 1"
      class="bg-white/10 hover:bg-white/20 text-white rounded-xl px-3 py-2 border border-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
    >
      &larr;
    </button>

    <button
      v-for="page in totalPages"
      :key="page"
      @click="goTo(page)"
      :class="[
        'rounded-xl px-4 py-2 transition-colors',
        page === currentPage
          ? 'bg-violet-600 text-white'
          : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
      ]"
    >
      {{ page }}
    </button>

    <button
      @click="goTo(currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="bg-white/10 hover:bg-white/20 text-white rounded-xl px-3 py-2 border border-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
    >
      &rarr;
    </button>
  </div>
</template>
