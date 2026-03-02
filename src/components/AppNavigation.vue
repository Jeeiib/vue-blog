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
  admin: 'Administration',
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
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
    <div class="max-w-4xl mx-auto px-4">
      <div class="h-16 flex items-center justify-between">
        <router-link to="/" class="text-xl font-bold text-white hover:text-violet-400 transition-colors">
          Vue Blog
        </router-link>

        <div class="flex items-center gap-3 sm:gap-6">
          <router-link
            to="/"
            class="text-slate-300 hover:text-white transition-colors text-sm"
            active-class="!text-violet-400"
          >
            Accueil
          </router-link>
          <router-link
            to="/about"
            class="text-slate-300 hover:text-white transition-colors text-sm"
            active-class="!text-violet-400"
          >
            À propos
          </router-link>
          <router-link
            v-if="isAdmin"
            to="/admin"
            class="text-slate-300 hover:text-white transition-colors text-sm"
            active-class="!text-violet-400"
          >
            Admin
          </router-link>
          <router-link
            v-if="!isAdmin"
            to="/login"
            class="text-slate-300 hover:text-white transition-colors text-sm"
            active-class="!text-violet-400"
          >
            Connexion
          </router-link>
          <button
            v-else
            @click="handleLogout"
            class="text-slate-300 hover:text-white transition-colors text-sm"
          >
            Déconnexion
          </button>
        </div>
      </div>

      <!-- Breadcrumb -->
      <div v-if="breadcrumbs.length > 1" class="pb-2 flex items-center gap-2 text-sm">
        <template v-for="(crumb, i) in breadcrumbs" :key="i">
          <span v-if="i > 0" class="text-slate-600">/</span>
          <router-link
            v-if="crumb.to"
            :to="crumb.to"
            class="text-slate-400 hover:text-white transition-colors"
          >
            {{ crumb.label }}
          </router-link>
          <span v-else class="text-slate-300 truncate max-w-xs">{{ crumb.label }}</span>
        </template>
      </div>
    </div>
  </nav>
</template>
