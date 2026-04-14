import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../axios'

export const useContentStore = defineStore('content', () => {
  const currentContent = ref(null)
  const generations = ref([])
  const history = ref([])
  const loading = ref(false)

  async function submitText(text) {
    loading.value = true
    try {
      const { data } = await api.post('/content/text', { text })
      currentContent.value = data.content
      return data.content
    } finally {
      loading.value = false
    }
  }

  async function submitUrl(url) {
    loading.value = true
    try {
      const { data } = await api.post('/content/url', { url })
      currentContent.value = data.content
      return data.content
    } finally {
      loading.value = false
    }
  }

  async function submitPdf(file) {
    loading.value = true
    try {
      const formData = new FormData()
      formData.append('pdf', file)
      const { data } = await api.post('/content/pdf', formData)
      currentContent.value = data.content
      return data.content
    } finally {
      loading.value = false
    }
  }

  async function submitYoutube(url) {
    loading.value = true
    try {
      const { data } = await api.post('/content/youtube', { url })
      currentContent.value = data.content
      return data.content
    } finally {
      loading.value = false
    }
  }

  async function generate(contentId) {
    loading.value = true
    try {
      const { data } = await api.post(`/generate/${contentId}`)
      generations.value = data.generations
      return data.generations
    } finally {
      loading.value = false
    }
  }

  async function regeneratePlatform(contentId, platform) {
    const { data } = await api.post(`/generate/${contentId}/${platform}`)
    const idx = generations.value.findIndex(g => g.platform === platform)
    if (idx !== -1) generations.value[idx] = data.generation
    else generations.value.push(data.generation)
    return data.generation
  }

  async function updateGeneration(id, editedText) {
    const { data } = await api.put(`/generation/${id}`, { edited_text: editedText })
    const idx = generations.value.findIndex(g => g.id === id)
    if (idx !== -1) generations.value[idx] = data.generation
    return data.generation
  }

  async function fetchHistory(page = 1) {
    const { data } = await api.get('/history', { params: { page } })
    history.value = data.contents
    return data
  }

  async function fetchContentDetail(contentId) {
    const { data } = await api.get(`/history/${contentId}`)
    currentContent.value = data.content
    generations.value = data.generations
    return data
  }

  async function deleteContent(contentId) {
    await api.delete(`/history/${contentId}`)
    history.value = history.value.filter(c => c.id !== contentId)
  }

  return {
    currentContent, generations, history, loading,
    submitText, submitUrl, submitPdf, submitYoutube,
    generate, regeneratePlatform, updateGeneration,
    fetchHistory, fetchContentDetail, deleteContent
  }
})
