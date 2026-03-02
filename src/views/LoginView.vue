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
  <div class="flex justify-center pt-12 animate-fade-up">
    <div class="w-full max-w-sm">
      <div class="text-center mb-10">
        <h1 class="font-serif text-3xl font-bold text-paper mb-2">Espace rédaction</h1>
        <p class="text-muted text-sm italic">Accès réservé aux correspondants</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="admin@blog.com"
            class="w-full bg-transparent border border-white/10 text-paper px-4 py-3 text-sm focus:outline-none focus:border-red placeholder:text-white/15 transition-colors"
          />
        </div>

        <div>
          <label class="block text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Mot de passe</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            class="w-full bg-transparent border border-white/10 text-paper px-4 py-3 text-sm focus:outline-none focus:border-red placeholder:text-white/15 transition-colors"
          />
        </div>

        <p v-if="error" class="text-red-light text-sm flex items-center gap-2">
          <span class="inline-block w-1.5 h-1.5 rounded-full bg-red"></span>
          {{ error }}
        </p>

        <button
          type="submit"
          class="w-full bg-red hover:bg-red-light text-white text-xs uppercase tracking-[0.2em] py-3.5 transition-colors font-medium"
        >
          Se connecter
        </button>
      </form>
    </div>
  </div>
</template>
