<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticles } from '@/composables/useArticles'
import ArticleForm from '@/components/ArticleForm.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

const route = useRoute()
const router = useRouter()
const { articles, getArticleById, addArticle, updateArticle, deleteArticle } = useArticles()

const showForm = ref(false)
const editingArticle = ref(null)
const showConfirm = ref(false)
const deletingId = ref(null)

onMounted(() => {
  if (route.query.edit) {
    const article = getArticleById(route.query.edit)
    if (article) {
      editingArticle.value = article
      showForm.value = true
    }
  }
})

function openCreate() {
  editingArticle.value = null
  showForm.value = true
}

function openEdit(article) {
  editingArticle.value = article
  showForm.value = true
}

function handleSubmit(data) {
  if (editingArticle.value) {
    updateArticle(editingArticle.value.id, data)
  } else {
    addArticle(data)
  }
  showForm.value = false
  editingArticle.value = null
  router.replace({ query: {} })
}

function handleCancel() {
  showForm.value = false
  editingArticle.value = null
  router.replace({ query: {} })
}

function askDelete(id) {
  deletingId.value = id
  showConfirm.value = true
}

function confirmDelete() {
  deleteArticle(deletingId.value)
  showConfirm.value = false
  deletingId.value = null
}
</script>

<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 animate-fade-up">
      <div>
        <p class="text-red text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Espace rédaction</p>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold text-paper">Salle de rédaction</h1>
      </div>
      <button
        v-if="!showForm"
        @click="openCreate"
        class="shrink-0 bg-red hover:bg-red-light text-white text-xs uppercase tracking-[0.15em] px-5 py-2.5 transition-colors"
      >
        + Nouvelle dépêche
      </button>
    </div>

    <div v-if="showForm" class="mb-10 animate-fade-up">
      <ArticleForm
        :article="editingArticle"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </div>

    <!-- Articles table -->
    <div class="animate-fade-up" style="animation-delay: 0.1s">
      <div class="border border-white/5 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="border-b border-white/10">
                <th class="text-[10px] uppercase tracking-[0.2em] text-muted font-medium px-5 py-3">Titre</th>
                <th class="text-[10px] uppercase tracking-[0.2em] text-muted font-medium px-5 py-3 hidden md:table-cell">Auteur</th>
                <th class="text-[10px] uppercase tracking-[0.2em] text-muted font-medium px-5 py-3 hidden md:table-cell">Date</th>
                <th class="text-[10px] uppercase tracking-[0.2em] text-muted font-medium px-5 py-3 hidden sm:table-cell">Rubrique</th>
                <th class="text-[10px] uppercase tracking-[0.2em] text-muted font-medium px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="article in articles"
                :key="article.id"
                class="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
              >
                <td class="px-5 py-4">
                  <router-link
                    :to="{ name: 'article-detail', params: { id: article.id } }"
                    class="text-paper text-sm font-medium group-hover:text-red-light transition-colors font-serif"
                  >
                    {{ article.titre.length > 50 ? article.titre.slice(0, 50) + '...' : article.titre }}
                  </router-link>
                </td>
                <td class="text-muted text-sm px-5 py-4 hidden md:table-cell">{{ article.auteur }}</td>
                <td class="text-muted text-xs px-5 py-4 hidden md:table-cell tracking-wider">{{ article.date }}</td>
                <td class="px-5 py-4 hidden sm:table-cell">
                  <span class="text-red text-[10px] uppercase tracking-[0.15em]">{{ article.categorie }}</span>
                </td>
                <td class="px-5 py-4 text-right">
                  <div class="flex gap-3 justify-end">
                    <button
                      @click="openEdit(article)"
                      class="text-muted hover:text-paper text-[10px] uppercase tracking-[0.15em] transition-colors"
                    >
                      Éditer
                    </button>
                    <button
                      @click="askDelete(article.id)"
                      class="text-muted hover:text-red-light text-[10px] uppercase tracking-[0.15em] transition-colors"
                    >
                      Suppr.
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <ConfirmDialog
      :visible="showConfirm"
      message="Supprimer cet article ? Cette action est irréversible."
      @confirm="confirmDelete"
      @cancel="showConfirm = false"
    />
  </div>
</template>
