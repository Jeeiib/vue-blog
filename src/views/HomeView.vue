<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticles } from '@/composables/useArticles'
import { useAuth } from '@/composables/useAuth'
import ArticleCard from '@/components/ArticleCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import AppPagination from '@/components/AppPagination.vue'

const route = useRoute()
const router = useRouter()
const { articles, categories, searchArticles } = useArticles()
const { isAdmin } = useAuth()

const searchQuery = ref('')
const currentPage = ref(1)

const activeCategory = computed(() => route.query.category || null)

function setCategory(cat) {
  if (cat === activeCategory.value) {
    router.push({ query: {} })
  } else {
    router.push({ query: { category: cat } })
  }
  currentPage.value = 1
}

const filteredArticles = computed(() => {
  let result = searchQuery.value
    ? searchArticles(searchQuery.value)
    : [...articles.value]

  if (activeCategory.value) {
    result = result.filter(a => a.categorie === activeCategory.value)
  }

  return result.sort((a, b) => new Date(b.date) - new Date(a.date))
})

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * 3
  return filteredArticles.value.slice(start, start + 3)
})

watch(searchQuery, () => {
  currentPage.value = 1
})
</script>

<template>
  <div>
    <div class="flex items-center justify-between gap-4 mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold text-white">Actualités</h1>
      <button
        v-if="isAdmin"
        @click="router.push({ name: 'admin' })"
        class="bg-violet-600 hover:bg-violet-500 text-white rounded-xl px-4 py-2 transition-colors text-sm"
      >
        + Nouvel article
      </button>
    </div>

    <SearchBar v-model="searchQuery" class="mb-6" />

    <div class="flex flex-wrap gap-2 mb-8">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="setCategory(cat)"
        :class="[
          'rounded-full px-4 py-1.5 text-sm transition-colors',
          activeCategory === cat
            ? 'bg-violet-600 text-white'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 border border-white/20'
        ]"
      >
        {{ cat }}
      </button>
    </div>

    <div v-if="paginatedArticles.length" class="grid gap-6 md:grid-cols-2">
      <ArticleCard
        v-for="article in paginatedArticles"
        :key="article.id"
        :article="article"
      />
    </div>
    <div v-else class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 text-center">
      <p class="text-slate-300">Aucun article trouvé.</p>
    </div>

    <AppPagination
      :total-items="filteredArticles.length"
      :items-per-page="3"
      :current-page="currentPage"
      @update:current-page="currentPage = $event"
    />
  </div>
</template>
