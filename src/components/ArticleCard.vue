<script setup>
defineProps({
  article: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <router-link
    :to="{ name: 'article-detail', params: { id: article.id } }"
    class="block bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
  >
    <div class="flex items-center gap-3 mb-3">
      <span class="bg-violet-500/20 text-violet-300 rounded-full px-3 py-1 text-sm">
        {{ article.categorie }}
      </span>
      <span class="text-slate-400 text-sm">{{ article.date }}</span>
    </div>
    <h2 class="text-xl font-bold text-white mb-2">{{ article.titre }}</h2>
    <p class="text-slate-300 text-sm mb-3">{{ article.contenu.slice(0, 100) }}...</p>
    <p class="text-slate-400 text-sm">Par {{ article.auteur }}</p>
  </router-link>
</template>
