<script setup>
defineProps({
  article: {
    type: Object,
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <!-- Featured (hero) card -->
  <router-link
    v-if="featured"
    :to="{ name: 'article-detail', params: { id: article.id } }"
    class="group block relative overflow-hidden"
  >
    <div class="border border-white/5 p-8 sm:p-10 relative">
      <div class="absolute top-0 left-0 w-1 h-full bg-red"></div>
      <div class="flex items-center gap-4 mb-4">
        <span class="bg-red text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1">
          {{ article.categorie }}
        </span>
        <span class="text-muted text-xs tracking-wider uppercase">{{ article.date }}</span>
      </div>
      <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-paper leading-tight mb-4 group-hover:text-red-light transition-colors duration-300">
        {{ article.titre }}
      </h2>
      <p class="text-paper/60 text-base sm:text-lg leading-relaxed max-w-3xl mb-4">
        {{ article.contenu.slice(0, 200) }}...
      </p>
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-paper">
          {{ article.auteur.charAt(0) }}
        </div>
        <span class="text-muted text-sm">{{ article.auteur }}</span>
      </div>
      <span class="absolute bottom-8 right-8 text-muted text-xs uppercase tracking-[0.3em] group-hover:text-red transition-colors">
        Lire &rarr;
      </span>
    </div>
  </router-link>

  <!-- Regular card -->
  <router-link
    v-else
    :to="{ name: 'article-detail', params: { id: article.id } }"
    class="group block border-t border-white/5 pt-6 pb-2"
  >
    <div class="flex items-center gap-3 mb-3">
      <span class="text-red text-[10px] font-bold uppercase tracking-[0.2em]">
        {{ article.categorie }}
      </span>
      <span class="text-white/10">|</span>
      <span class="text-muted text-xs">{{ article.date }}</span>
    </div>
    <h3 class="font-serif text-xl sm:text-2xl font-bold text-paper leading-snug mb-2 group-hover:text-red-light transition-colors duration-300">
      {{ article.titre }}
    </h3>
    <p class="text-paper/50 text-sm leading-relaxed mb-3">
      {{ article.contenu.slice(0, 120) }}...
    </p>
    <span class="text-muted text-xs">Par {{ article.auteur }}</span>
  </router-link>
</template>
