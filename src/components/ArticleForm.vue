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
  <form @submit.prevent="handleSubmit" class="border border-white/10 p-6 sm:p-8 space-y-5">
    <h3 class="font-serif text-xl font-bold text-paper">
      {{ article ? 'Modifier la dépêche' : 'Nouvelle dépêche' }}
    </h3>

    <div>
      <label class="block text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Titre</label>
      <input
        v-model="titre"
        type="text"
        required
        class="w-full bg-transparent border border-white/10 text-paper px-4 py-3 text-sm focus:outline-none focus:border-red placeholder:text-white/15 transition-colors"
      />
    </div>

    <div>
      <label class="block text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Contenu</label>
      <textarea
        v-model="contenu"
        rows="6"
        required
        class="w-full bg-transparent border border-white/10 text-paper px-4 py-3 text-sm focus:outline-none focus:border-red placeholder:text-white/15 transition-colors resize-y"
      ></textarea>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label class="block text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Auteur</label>
        <input
          v-model="auteur"
          type="text"
          required
          class="w-full bg-transparent border border-white/10 text-paper px-4 py-3 text-sm focus:outline-none focus:border-red placeholder:text-white/15 transition-colors"
        />
      </div>
      <div>
        <label class="block text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Rubrique</label>
        <select
          v-model="categorie"
          class="w-full bg-ink border border-white/10 text-paper px-4 py-3 text-sm focus:outline-none focus:border-red transition-colors"
        >
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>
    </div>

    <div class="flex gap-4 pt-3">
      <button type="submit" class="bg-red hover:bg-red-light text-white text-xs uppercase tracking-[0.15em] px-5 py-2.5 transition-colors">
        Publier
      </button>
      <button type="button" @click="emit('cancel')" class="text-muted hover:text-paper text-xs uppercase tracking-[0.15em] border border-white/10 px-5 py-2.5 hover:border-white/30 transition-all">
        Annuler
      </button>
    </div>
  </form>
</template>
