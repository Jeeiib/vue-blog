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

const activeCategory = computed(() => route.query.category || null)
const currentPage = computed(() => parseInt(route.query.page) || 1)

function setCategory(cat) {
  if (cat === activeCategory.value) {
    router.push({ query: {} })
  } else {
    router.push({ query: { category: cat } })
  }
}

function setPage(page) {
  router.push({ query: { ...route.query, page: page > 1 ? page : undefined } })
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

const heroArticle = computed(() => filteredArticles.value[0] || null)

const restArticles = computed(() => {
  const nonHero = filteredArticles.value.slice(1)
  const start = (currentPage.value - 1) * 3
  return nonHero.slice(start, start + 3)
})

const totalForPagination = computed(() => {
  if (filteredArticles.value.length <= 1) return 0
  return filteredArticles.value.length - 1
})

watch(searchQuery, () => {
  setPage(1)
})
</script>

<template>
  <div>
    <!-- Section header -->
    <div class="flex items-end justify-between gap-4 mb-6 animate-fade-up">
      <div>
        <p class="text-red text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Édition du jour</p>
        <h2 class="font-serif text-2xl sm:text-3xl font-bold text-paper">Les dernières dépêches</h2>
      </div>
      <button
        v-if="isAdmin"
        @click="router.push({ name: 'admin' })"
        class="shrink-0 bg-red hover:bg-red-light text-white text-xs uppercase tracking-[0.15em] px-4 py-2 transition-colors"
      >
        + Article
      </button>
    </div>

    <SearchBar v-model="searchQuery" class="mb-8 animate-fade-up" style="animation-delay: 0.1s" />

    <!-- Category filters -->
    <div class="flex flex-wrap gap-2 mb-10 animate-fade-up" style="animation-delay: 0.15s">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="setCategory(cat)"
        :class="[
          'text-[10px] uppercase tracking-[0.2em] px-4 py-1.5 transition-all duration-200 border',
          activeCategory === cat
            ? 'bg-red border-red text-white'
            : 'border-white/10 text-muted hover:border-white/30 hover:text-paper'
        ]"
      >
        {{ cat }}
      </button>
    </div>

    <div v-if="filteredArticles.length">
      <!-- Hero article -->
      <div v-if="heroArticle && currentPage === 1" class="mb-2 animate-fade-up" style="animation-delay: 0.2s">
        <ArticleCard :article="heroArticle" :featured="true" />
      </div>

      <!-- Rest of articles -->
      <div class="animate-fade-up" style="animation-delay: 0.3s">
        <ArticleCard
          v-for="article in restArticles"
          :key="article.id"
          :article="article"
        />
      </div>
    </div>

    <div v-else class="py-20 text-center animate-fade-in">
      <p class="font-serif text-2xl text-paper/30 italic">Aucun article trouvé</p>
      <p class="text-muted text-sm mt-2">Les archives restent silencieuses sur ce sujet.</p>
    </div>

    <AppPagination
      :total-items="totalForPagination"
      :items-per-page="3"
      :current-page="currentPage"
      @update:current-page="setPage($event)"
    />
  </div>
</template>
