<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useArticles } from '@/composables/useArticles'

const route = useRoute()
const router = useRouter()
const { isAdmin, logout } = useAuth()
const { getArticleById } = useArticles()

function handleLogout() {
  logout()
  router.push('/')
}

const routeLabels = {
  home: 'Accueil',
  about: 'À propos',
  admin: 'Rédaction',
  login: 'Connexion',
  'article-detail': 'Article',
  'not-found': '404'
}

const breadcrumbs = computed(() => {
  const crumbs = [{ label: 'Accueil', to: '/' }]

  if (route.name && route.name !== 'home') {
    if (route.name === 'article-detail') {
      const article = getArticleById(route.params.id)
      crumbs.push({
        label: article ? article.titre : 'Article',
        to: null
      })
    } else {
      crumbs.push({
        label: routeLabels[route.name] || route.name,
        to: null
      })
    }
  }

  return crumbs
})

const today = new Date().toLocaleDateString('fr-FR', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})
</script>

<template>
  <header class="border-b border-white/5">
    <!-- Top bar -->
    <div class="max-w-5xl mx-auto px-6 md:px-10">
      <div class="flex items-center justify-between py-2 text-xs text-muted tracking-wide uppercase">
        <span>{{ today }}</span>
        <div class="flex items-center gap-4 sm:gap-6">
          <router-link
            to="/"
            class="hover:text-paper transition-colors"
            :class="{ 'text-red': route.name === 'home' }"
          >
            Accueil
          </router-link>
          <router-link
            to="/about"
            class="hover:text-paper transition-colors"
            :class="{ 'text-red': route.name === 'about' }"
          >
            À propos
          </router-link>
          <router-link
            v-if="isAdmin"
            to="/admin"
            class="hover:text-paper transition-colors"
            :class="{ 'text-red': route.name === 'admin' }"
          >
            Rédaction
          </router-link>
          <router-link
            v-if="!isAdmin"
            to="/login"
            class="hover:text-paper transition-colors"
            :class="{ 'text-red': route.name === 'login' }"
          >
            Connexion
          </router-link>
          <button
            v-else
            @click="handleLogout"
            class="hover:text-red-light transition-colors"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </div>

    <!-- Masthead -->
    <div class="rule-thick max-w-5xl mx-auto mx-6 md:mx-10"></div>
    <div class="max-w-5xl mx-auto px-6 md:px-10 py-5 text-center">
      <router-link to="/" class="group">
        <h1 class="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-paper tracking-tight leading-none">
          Le Monde Parodique
        </h1>
        <p class="mt-1 text-xs sm:text-sm text-muted italic tracking-widest uppercase">
          Toute la désinformation, en toute transparence
        </p>
      </router-link>
    </div>
    <div class="rule-thick max-w-5xl mx-auto mx-6 md:mx-10"></div>

    <!-- Breadcrumb -->
    <div v-if="breadcrumbs.length > 1" class="max-w-5xl mx-auto px-6 md:px-10 py-2">
      <div class="flex items-center gap-2 text-xs text-muted">
        <template v-for="(crumb, i) in breadcrumbs" :key="i">
          <span v-if="i > 0" class="text-white/20">&rsaquo;</span>
          <router-link
            v-if="crumb.to"
            :to="crumb.to"
            class="hover:text-paper transition-colors uppercase tracking-wider"
          >
            {{ crumb.label }}
          </router-link>
          <span v-else class="text-paper/60 truncate max-w-sm">{{ crumb.label }}</span>
        </template>
      </div>
    </div>
  </header>
</template>
