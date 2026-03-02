<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { isAdmin, logout } = useAuth()

function handleLogout() {
  logout()
  router.push('/')
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
    <div class="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
      <router-link to="/" class="text-xl font-bold text-white hover:text-violet-400 transition-colors">
        Vue Blog
      </router-link>

      <div class="flex items-center gap-6">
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
  </nav>
</template>
