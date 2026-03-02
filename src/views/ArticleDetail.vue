<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useArticles } from '@/composables/useArticles'

const props = defineProps({
  id: { type: [String, Number], required: true }
})

const router = useRouter()
const { getArticleById } = useArticles()

const article = computed(() => getArticleById(props.id))

if (!article.value) {
  router.push({ name: 'not-found' })
}
</script>

<template>
  <div v-if="article">
    <button
      @click="router.back()"
      class="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2 border border-white/20 transition-colors mb-6"
    >
      &larr; Retour
    </button>

    <article class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
      <div class="flex items-center gap-3 mb-4">
        <span class="bg-violet-500/20 text-violet-300 rounded-full px-3 py-1 text-sm">
          {{ article.categorie }}
        </span>
        <span class="text-slate-400 text-sm">{{ article.date }}</span>
      </div>

      <h1 class="text-3xl font-bold text-white mb-4">{{ article.titre }}</h1>
      <p class="text-slate-400 mb-6">Par {{ article.auteur }}</p>
      <div class="text-slate-200 leading-relaxed whitespace-pre-line">{{ article.contenu }}</div>
    </article>
  </div>
</template>
