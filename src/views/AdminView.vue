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
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold text-white">Dashboard Administration</h1>
      <button
        v-if="!showForm"
        @click="openCreate"
        class="bg-violet-600 hover:bg-violet-500 text-white rounded-xl px-4 py-2 transition-colors text-sm"
      >
        + Nouvel article
      </button>
    </div>

    <ArticleForm
      v-if="showForm"
      :article="editingArticle"
      @submit="handleSubmit"
      @cancel="handleCancel"
      class="mb-8"
    />

    <div class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b border-white/10">
              <th class="text-slate-300 text-sm font-medium px-4 py-3">Titre</th>
              <th class="text-slate-300 text-sm font-medium px-4 py-3 hidden md:table-cell">Auteur</th>
              <th class="text-slate-300 text-sm font-medium px-4 py-3 hidden md:table-cell">Date</th>
              <th class="text-slate-300 text-sm font-medium px-4 py-3 hidden sm:table-cell">Catégorie</th>
              <th class="text-slate-300 text-sm font-medium px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="article in articles"
              :key="article.id"
              class="border-b border-white/5 hover:bg-white/5 transition-colors"
            >
              <td class="text-white text-sm px-4 py-3">
                <router-link :to="{ name: 'article-detail', params: { id: article.id } }" class="hover:text-violet-400 transition-colors">
                  {{ article.titre.length > 40 ? article.titre.slice(0, 40) + '...' : article.titre }}
                </router-link>
              </td>
              <td class="text-slate-300 text-sm px-4 py-3 hidden md:table-cell">{{ article.auteur }}</td>
              <td class="text-slate-400 text-sm px-4 py-3 hidden md:table-cell">{{ article.date }}</td>
              <td class="px-4 py-3 hidden sm:table-cell">
                <span class="bg-violet-500/20 text-violet-300 rounded-full px-3 py-1 text-xs">{{ article.categorie }}</span>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex gap-2 justify-end">
                  <button
                    @click="openEdit(article)"
                    class="bg-white/10 hover:bg-white/20 text-white rounded-lg px-3 py-1 text-xs border border-white/20 transition-colors"
                  >
                    Modifier
                  </button>
                  <button
                    @click="askDelete(article.id)"
                    class="bg-rose-600/80 hover:bg-rose-500 text-white rounded-lg px-3 py-1 text-xs transition-colors"
                  >
                    Supprimer
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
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
