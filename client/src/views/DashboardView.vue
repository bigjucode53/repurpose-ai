<template>
  <div class="pt-16">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p class="text-sm text-gray-500 mt-1">Bienvenue, {{ authStore.user?.name }}</p>
      </div>
      <router-link to="/new"
        class="px-5 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition flex items-center gap-2">
        <span>+</span> Nouveau contenu
      </router-link>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <p class="text-sm text-gray-500">Credits restants</p>
        <p class="text-3xl font-bold text-primary-600 mt-1">{{ authStore.user?.credits_remaining || 0 }}</p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <p class="text-sm text-gray-500">Contenus generes</p>
        <p class="text-3xl font-bold text-gray-900 mt-1">{{ totalContents }}</p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <p class="text-sm text-gray-500">Plan actuel</p>
        <p class="text-3xl font-bold text-emerald-600 mt-1 capitalize">{{ authStore.user?.plan || 'free' }}</p>
      </div>
    </div>

    <!-- History Table -->
    <div class="bg-white rounded-xl border border-gray-200">
      <div class="px-5 py-4 border-b border-gray-200">
        <h2 class="font-semibold text-gray-900">Historique</h2>
      </div>

      <LoadingSpinner v-if="loading" />

      <div v-else-if="contentStore.history.length === 0" class="p-8 text-center text-gray-400">
        <p class="text-lg mb-2">Aucun contenu pour l'instant</p>
        <router-link to="/new" class="text-primary-600 hover:underline text-sm">Creer votre premier contenu</router-link>
      </div>

      <table v-else class="w-full">
        <thead>
          <tr class="text-xs text-gray-500 uppercase">
            <th class="text-left px-5 py-3 font-medium">Titre</th>
            <th class="text-left px-5 py-3 font-medium">Source</th>
            <th class="text-left px-5 py-3 font-medium">Statut</th>
            <th class="text-left px-5 py-3 font-medium">Date</th>
            <th class="text-right px-5 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-for="content in contentStore.history" :key="content.id" class="hover:bg-gray-50 transition">
            <td class="px-5 py-3">
              <router-link :to="`/history/${content.id}`" class="text-sm font-medium text-gray-900 hover:text-primary-600">
                {{ content.title || 'Sans titre' }}
              </router-link>
            </td>
            <td class="px-5 py-3">
              <span class="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">{{ content.source_type }}</span>
            </td>
            <td class="px-5 py-3">
              <span class="text-xs px-2 py-1 rounded-full"
                :class="content.status === 'generated' ? 'bg-green-100 text-green-700' : content.status === 'error' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'">
                {{ statusLabel(content.status) }}
              </span>
            </td>
            <td class="px-5 py-3 text-sm text-gray-500">{{ formatDate(content.created_at) }}</td>
            <td class="px-5 py-3 text-right">
              <router-link v-if="content.status === 'generated'" :to="`/result/${content.id}`"
                class="text-xs text-primary-600 hover:underline mr-3">Voir</router-link>
              <button @click="handleDelete(content.id)" class="text-xs text-red-500 hover:underline">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="px-5 py-3 border-t border-gray-200 flex justify-center gap-2">
        <button
          v-for="p in totalPages" :key="p"
          @click="loadPage(p)"
          class="px-3 py-1 text-sm rounded"
          :class="p === currentPage ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'"
        >{{ p }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useContentStore } from '../stores/content'
import { useToast } from '../composables/useToast'
import LoadingSpinner from '../components/common/LoadingSpinner.vue'

const authStore = useAuthStore()
const contentStore = useContentStore()
const { showToast } = useToast()

const loading = ref(true)
const currentPage = ref(1)
const totalContents = ref(0)
const totalPages = ref(1)

onMounted(() => loadPage(1))

async function loadPage(page) {
  loading.value = true
  try {
    const data = await contentStore.fetchHistory(page)
    currentPage.value = data.page
    totalContents.value = data.total
    totalPages.value = data.pages
  } catch {
    showToast('Erreur lors du chargement', 'error')
  } finally {
    loading.value = false
  }
}

async function handleDelete(id) {
  if (!confirm('Supprimer ce contenu et toutes ses generations ?')) return
  try {
    await contentStore.deleteContent(id)
    showToast('Contenu supprime', 'success')
    totalContents.value--
  } catch {
    showToast('Erreur lors de la suppression', 'error')
  }
}

function statusLabel(status) {
  const map = { pending: 'En attente', analyzed: 'Analyse', generated: 'Genere', error: 'Erreur' }
  return map[status] || status
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
</script>
