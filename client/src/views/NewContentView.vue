<template>
  <div class="pt-16 max-w-3xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Nouveau contenu</h1>
      <p class="text-sm text-gray-500 mt-1">Soumettez un contenu source pour generer 6 formats optimises</p>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 p-6">
      <InputSelector :selected="inputType" @select="inputType = $event" />

      <LoadingSpinner v-if="contentStore.loading" message="Extraction et analyse en cours..." />

      <template v-else>
        <TextInput v-if="inputType === 'text'" @submit="submitText" />
        <UrlInput v-if="inputType === 'url'" @submit="submitUrl" />
        <PdfUpload v-if="inputType === 'pdf'" @submit="submitPdf" />
        <YoutubeInput v-if="inputType === 'youtube'" @submit="submitYoutube" />
      </template>

      <AlertMessage v-if="error" :message="error" type="error" class="mt-4" />
    </div>

    <!-- Content preview once extracted -->
    <div v-if="contentStore.currentContent && !contentStore.loading" class="mt-6 bg-white rounded-xl border border-gray-200 p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="font-semibold text-gray-900">Contenu extrait</h2>
          <span class="text-xs text-gray-400">{{ contentStore.currentContent.extracted_text.length }} caracteres</span>
        </div>
        <button
          @click="launchGeneration"
          :disabled="generating"
          class="px-6 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 transition flex items-center gap-2"
        >
          <span v-if="generating" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          {{ generating ? 'Generation en cours...' : 'Generer les 6 formats' }}
        </button>
      </div>
      <p class="text-sm text-gray-600 max-h-40 overflow-y-auto whitespace-pre-wrap">
        {{ contentStore.currentContent.extracted_text.substring(0, 1000) }}{{ contentStore.currentContent.extracted_text.length > 1000 ? '...' : '' }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '../stores/content'
import { useToast } from '../composables/useToast'
import InputSelector from '../components/input/InputSelector.vue'
import TextInput from '../components/input/TextInput.vue'
import UrlInput from '../components/input/UrlInput.vue'
import PdfUpload from '../components/input/PdfUpload.vue'
import YoutubeInput from '../components/input/YoutubeInput.vue'
import LoadingSpinner from '../components/common/LoadingSpinner.vue'
import AlertMessage from '../components/common/AlertMessage.vue'

const router = useRouter()
const contentStore = useContentStore()
const { showToast } = useToast()

const inputType = ref('text')
const error = ref('')
const generating = ref(false)

async function submitText(text) {
  error.value = ''
  try {
    await contentStore.submitText(text)
    showToast('Contenu soumis avec succes', 'success')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur'
  }
}

async function submitUrl(url) {
  error.value = ''
  try {
    await contentStore.submitUrl(url)
    showToast('URL extraite avec succes', 'success')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur lors de l\'extraction'
  }
}

async function submitPdf(file) {
  error.value = ''
  try {
    await contentStore.submitPdf(file)
    showToast('PDF extrait avec succes', 'success')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur lors du traitement du PDF'
  }
}

async function submitYoutube(url) {
  error.value = ''
  try {
    await contentStore.submitYoutube(url)
    showToast('Transcription extraite avec succes', 'success')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur lors de l\'extraction YouTube'
  }
}

async function launchGeneration() {
  generating.value = true
  error.value = ''
  try {
    await contentStore.generate(contentStore.currentContent.id)
    router.push(`/result/${contentStore.currentContent.id}`)
  } catch (err) {
    error.value = err.response?.data?.error || 'Erreur lors de la generation'
  } finally {
    generating.value = false
  }
}
</script>
