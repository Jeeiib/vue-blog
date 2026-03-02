<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const error = ref('')

function handleLogin() {
  error.value = ''
  if (login(email.value, password.value)) {
    router.push(route.query.redirect || '/')
  } else {
    error.value = 'Identifiants incorrects'
  }
}
</script>

<template>
  <div class="flex justify-center">
    <div class="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
      <h1 class="text-2xl font-bold text-white mb-6 text-center">Connexion</h1>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-slate-300 text-sm mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="admin@blog.com"
            class="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-slate-500"
          />
        </div>

        <div>
          <label class="block text-slate-300 text-sm mb-1">Mot de passe</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••"
            class="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-slate-500"
          />
        </div>

        <p v-if="error" class="text-rose-400 text-sm">{{ error }}</p>

        <button
          type="submit"
          class="w-full bg-violet-600 hover:bg-violet-500 text-white rounded-xl px-4 py-2.5 transition-colors font-medium"
        >
          Se connecter
        </button>
      </form>
    </div>
  </div>
</template>
