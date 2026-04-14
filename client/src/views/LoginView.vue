<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-blue-100 px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold">
          <span class="text-primary-600">Repurpose</span><span class="text-gray-900">AI</span>
        </h1>
        <p class="text-gray-500 mt-2 text-sm">Un article, 6 formats. Propulse par l'IA.</p>
      </div>

      <form @submit.prevent="handleLogin" class="bg-white rounded-2xl shadow-lg p-8">
        <h2 class="text-xl font-semibold mb-6">Connexion</h2>

        <AlertMessage v-if="error" :message="error" type="error" class="mb-4" />

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input v-model="email" type="email" required
              class="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="vous@agence.fr" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <input v-model="password" type="password" required
              class="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="••••••••" />
          </div>
        </div>

        <button type="submit" :disabled="loading"
          class="w-full mt-6 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 transition">
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>

        <p class="text-center text-sm text-gray-500 mt-4">
          Pas encore de compte ?
          <router-link to="/register" class="text-primary-600 hover:underline">Creer un compte</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import AlertMessage from '../components/common/AlertMessage.vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    await authStore.login(email.value, password.value)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur de connexion'
  } finally {
    loading.value = false
  }
}
</script>
