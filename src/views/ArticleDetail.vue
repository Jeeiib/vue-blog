<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useArticles } from '@/composables/useArticles'
import { useAuth } from '@/composables/useAuth'

const props = defineProps({
  id: { type: [String, Number], required: true }
})

const router = useRouter()
const { getArticleById, deleteArticle } = useArticles()
const { isAdmin } = useAuth()

const article = computed(() => getArticleById(props.id))

const showConfirm = ref(false)

if (!article.value) {
  router.push({ name: 'not-found' })
}

function handleDelete() {
  deleteArticle(article.value.id)
  router.push('/')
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

      <div v-if="isAdmin" class="flex gap-3 mt-8 pt-6 border-t border-white/10">
        <button
          @click="router.push({ name: 'admin', query: { edit: article.id } })"
          class="bg-violet-600 hover:bg-violet-500 text-white rounded-xl px-4 py-2 transition-colors text-sm"
        >
          Modifier
        </button>
        <button
          @click="showConfirm = true"
          class="bg-rose-600/80 hover:bg-rose-500 text-white rounded-xl px-4 py-2 transition-colors text-sm"
        >
          Supprimer
        </button>
      </div>
    </article>

    <!-- Confirm dialog (will be replaced by ConfirmDialog component in Task 7) -->
    <div v-if="showConfirm" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div class="bg-slate-800 border border-white/20 rounded-2xl p-6 max-w-sm mx-4">
        <p class="text-white mb-6">Supprimer cet article ? Cette action est irréversible.</p>
        <div class="flex gap-3 justify-end">
          <button @click="showConfirm = false" class="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2 border border-white/20 transition-colors">Annuler</button>
          <button @click="handleDelete" class="bg-rose-600/80 hover:bg-rose-500 text-white rounded-xl px-4 py-2 transition-colors">Confirmer</button>
        </div>
      </div>
    </div>
  </div>
</template>
