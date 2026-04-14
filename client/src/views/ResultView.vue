<template>
  <div class="pt-16">
    <LoadingSpinner v-if="loading" message="Chargement des resultats..." />

    <template v-else-if="contentStore.currentContent">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">{{ contentStore.currentContent.title || 'Resultats' }}</h1>
          <p class="text-sm text-gray-500 mt-1">
            {{ contentStore.generations.length }} formats generes
            <span class="mx-1">·</span>
            Source : {{ sourceTypeLabel }}
          </p>
        </div>
        <div class="flex gap-3">
          <router-link to="/new"
            class="px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-50 transition">
            Nouveau contenu
          </router-link>
          <router-link to="/"
            class="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition">
            Tableau de bord
          </router-link>
        </div>
      </div>

      <PlatformGrid
        :generations="contentStore.generations"
        @save="handleSave"
        @regenerate="handleRegenerate"
      />
    </template>

    <div v-else class="text-center py-20 text-gray-400">
      <p class="text-lg">Aucun resultat</p>
      <router-link to="/new" class="text-primary-600 hover:underline text-sm mt-2 inline-block">Creer un nouveau contenu</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useContentStore } from '../stores/content'
import { useToast } from '../composables/useToast'
import PlatformGrid from '../components/output/PlatformGrid.vue'
import LoadingSpinner from '../components/common/LoadingSpinner.vue'

const route = useRoute()
const contentStore = useContentStore()
const { showToast } = useToast()
const loading = ref(true)

const sourceTypeLabel = computed(() => {
  const map = { text: 'Texte', url: 'URL', pdf: 'PDF', youtube: 'YouTube' }
  return map[contentStore.currentContent?.source_type] || ''
})

onMounted(async () => {
  try {
    await contentStore.fetchContentDetail(route.params.id)
  } catch {
    showToast('Erreur lors du chargement', 'error')
  } finally {
    loading.value = false
  }
})

async function handleSave({ id, text }) {
  try {
    await contentStore.updateGeneration(id, text)
    showToast('Modification sauvegardee', 'success')
  } catch {
    showToast('Erreur lors de la sauvegarde', 'error')
  }
}

async function handleRegenerate(platform) {
  try {
    showToast('Regeneration en cours...', 'info')
    await contentStore.regeneratePlatform(contentStore.currentContent.id, platform)
    showToast(`${platform} regenere avec succes`, 'success')
  } catch {
    showToast('Erreur lors de la regeneration', 'error')
  }
}
</script>
