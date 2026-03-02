<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useArticles } from '@/composables/useArticles'
import { useAuth } from '@/composables/useAuth'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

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
  <div v-if="article" class="max-w-3xl mx-auto">
    <!-- Back -->
    <button
      @click="router.back()"
      class="text-muted hover:text-paper text-xs uppercase tracking-[0.2em] mb-8 transition-colors inline-flex items-center gap-2"
    >
      <span>&larr;</span> Retour aux dépêches
    </button>

    <article class="animate-fade-up">
      <!-- Meta -->
      <div class="flex items-center gap-4 mb-6">
        <span class="bg-red text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1">
          {{ article.categorie }}
        </span>
        <span class="text-muted text-xs tracking-wider uppercase">{{ article.date }}</span>
      </div>

      <!-- Title -->
      <h1 class="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-paper leading-[1.1] mb-6">
        {{ article.titre }}
      </h1>

      <!-- Image -->
      <img
        v-if="article.image"
        :src="article.image"
        :alt="article.titre"
        class="w-full h-64 sm:h-96 object-cover mb-8 opacity-70"
      />

      <!-- Author -->
      <div class="flex items-center gap-3 mb-8 pb-8 border-b border-white/10">
        <div class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-serif font-bold text-paper text-sm">
          {{ article.auteur.charAt(0) }}
        </div>
        <div>
          <p class="text-paper text-sm font-medium">{{ article.auteur }}</p>
          <p class="text-muted text-xs">Correspondant spécial</p>
        </div>
      </div>

      <!-- Content -->
      <div class="text-paper/80 text-lg leading-[1.9] font-light whitespace-pre-line">
        <span class="font-serif text-5xl font-bold text-red float-left mr-3 mt-1 leading-none">{{ article.contenu.charAt(0) }}</span>{{ article.contenu.slice(1) }}
      </div>

      <!-- Admin actions -->
      <div v-if="isAdmin" class="flex gap-4 mt-12 pt-8 border-t border-white/10">
        <button
          @click="router.push({ name: 'admin', query: { edit: article.id } })"
          class="text-muted hover:text-paper text-xs uppercase tracking-[0.2em] border border-white/10 px-5 py-2.5 hover:border-white/30 transition-all"
        >
          Modifier
        </button>
        <button
          @click="showConfirm = true"
          class="text-red-light hover:text-white hover:bg-red text-xs uppercase tracking-[0.2em] border border-red/30 px-5 py-2.5 hover:border-red transition-all"
        >
          Supprimer
        </button>
      </div>
    </article>

    <ConfirmDialog
      :visible="showConfirm"
      message="Supprimer cet article ? Cette action est irréversible."
      @confirm="handleDelete"
      @cancel="showConfirm = false"
    />
  </div>
</template>
