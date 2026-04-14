<template>
  <div class="pt-16">
    <LoadingSpinner v-if="loading" message="Chargement..." />

    <template v-else-if="contentStore.currentContent">
      <div class="flex items-center justify-between mb-6">
        <div>
          <router-link to="/" class="text-sm text-gray-500 hover:text-primary-600 transition mb-2 inline-block">&larr; Retour</router-link>
          <h1 class="text-2xl font-bold text-gray-900">{{ contentStore.currentContent.title || 'Sans titre' }}</h1>
          <p class="text-sm text-gray-500 mt-1">
            {{ sourceTypeLabel }} · {{ formatDate(contentStore.currentContent.created_at) }}
          </p>
        </div>
        <div class="flex gap-3">
          <router-link v-if="contentStore.currentContent.status === 'generated'" :to="`/result/${contentStore.currentContent.id}`"
            class="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition">
            Voir les resultats
          </router-link>
        </div>
      </div>

      <!-- Source content -->
      <div class="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 class="font-semibold text-gray-900 mb-3">Contenu source</h2>
        <p class="text-sm text-gray-600 whitespace-pre-wrap max-h-60 overflow-y-auto">
          {{ contentStore.currentContent.extracted_text }}
        </p>
      </div>

      <!-- Analysis -->
      <div v-if="analysis" class="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 class="font-semibold text-gray-900 mb-3">Analyse IA</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div><span class="font-medium text-gray-700">Ton :</span> <span class="text-gray-600">{{ analysis.tone }}</span></div>
          <div><span class="font-medium text-gray-700">Audience :</span> <span class="text-gray-600">{{ analysis.target_audience }}</span></div>
          <div class="col-span-2"><span class="font-medium text-gray-700">Resume :</span> <span class="text-gray-600">{{ analysis.summary }}</span></div>
          <div>
            <span class="font-medium text-gray-700">Sujets :</span>
            <div class="flex flex-wrap gap-1 mt-1">
              <span v-for="t in analysis.topics" :key="t" class="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{{ t }}</span>
            </div>
          </div>
          <div>
            <span class="font-medium text-gray-700">Mots-cles :</span>
            <div class="flex flex-wrap gap-1 mt-1">
              <span v-for="k in analysis.keywords" :key="k" class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{{ k }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Generations -->
      <PlatformGrid
        v-if="contentStore.generations.length"
        :generations="contentStore.generations"
        @save="handleSave"
        @regenerate="handleRegenerate"
      />
    </template>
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

const analysis = computed(() => {
  try { return JSON.parse(contentStore.currentContent?.analysis_json || 'null') } catch { return null }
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
    showToast('Regenere avec succes', 'success')
  } catch {
    showToast('Erreur lors de la regeneration', 'error')
  }
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
</script>
