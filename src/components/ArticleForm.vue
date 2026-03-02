<script setup>
import { ref } from 'vue'
import { useArticles } from '@/composables/useArticles'

const props = defineProps({
  article: { type: Object, default: null }
})

const emit = defineEmits(['submit', 'cancel'])

const { categories } = useArticles()

const titre = ref(props.article?.titre || '')
const contenu = ref(props.article?.contenu || '')
const auteur = ref(props.article?.auteur || '')
const categorie = ref(props.article?.categorie || categories[0])

function handleSubmit() {
  emit('submit', {
    titre: titre.value,
    contenu: contenu.value,
    auteur: auteur.value,
    categorie: categorie.value
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 space-y-4">
    <h3 class="text-lg font-bold text-white">
      {{ article ? 'Modifier l\'article' : 'Nouvel article' }}
    </h3>

    <div>
      <label class="block text-slate-300 text-sm mb-1">Titre</label>
      <input
        v-model="titre"
        type="text"
        required
        class="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-slate-500"
      />
    </div>

    <div>
      <label class="block text-slate-300 text-sm mb-1">Contenu</label>
      <textarea
        v-model="contenu"
        rows="5"
        required
        class="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-slate-500 resize-y"
      ></textarea>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-slate-300 text-sm mb-1">Auteur</label>
        <input
          v-model="auteur"
          type="text"
          required
          class="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-slate-500"
        />
      </div>
      <div>
        <label class="block text-slate-300 text-sm mb-1">Catégorie</label>
        <select
          v-model="categorie"
          class="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          <option v-for="cat in categories" :key="cat" :value="cat" class="bg-slate-800">{{ cat }}</option>
        </select>
      </div>
    </div>

    <div class="flex gap-3 pt-2">
      <button type="submit" class="bg-violet-600 hover:bg-violet-500 text-white rounded-xl px-4 py-2 transition-colors">
        Sauvegarder
      </button>
      <button type="button" @click="emit('cancel')" class="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2 border border-white/20 transition-colors">
        Annuler
      </button>
    </div>
  </form>
</template>
