<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-blue-100 px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold">
          <span class="text-primary-600">Repurpose</span><span class="text-gray-900">AI</span>
        </h1>
        <p class="text-gray-500 mt-2 text-sm">Creez votre compte pour commencer</p>
      </div>

      <form @submit.prevent="handleRegister" class="bg-white rounded-2xl shadow-lg p-8">
        <h2 class="text-xl font-semibold mb-6">Inscription</h2>

        <AlertMessage v-if="error" :message="error" type="error" class="mb-4" />

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <input v-model="form.name" type="text" required
              class="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Jean Dupont" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input v-model="form.email" type="email" required
              class="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="vous@agence.fr" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Agence / Entreprise</label>
            <input v-model="form.company" type="text"
              class="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Mon agence (optionnel)" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <input v-model="form.password" type="password" required minlength="6"
              class="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="6 caractères minimum" />
          </div>
        </div>

        <button type="submit" :disabled="loading"
          class="w-full mt-6 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 transition">
          {{ loading ? 'Inscription...' : 'Creer mon compte' }}
        </button>

        <p class="text-center text-sm text-gray-500 mt-4">
          Deja inscrit ?
          <router-link to="/login" class="text-primary-600 hover:underline">Se connecter</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import AlertMessage from '../components/common/AlertMessage.vue'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({ name: '', email: '', company: '', password: '' })
const loading = ref(false)
const error = ref('')

async function handleRegister() {
  loading.value = true
  error.value = ''
  try {
    await authStore.register(form)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur lors de l\'inscription'
  } finally {
    loading.value = false
  }
}
</script>
