<template>
  <header class="fixed top-0 left-64 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-40">
    <div class="flex items-center gap-3">
      <h2 class="text-lg font-semibold text-gray-800">{{ pageTitle }}</h2>
    </div>
    <div class="flex items-center gap-4">
      <div class="text-sm text-gray-500">
        <span class="font-medium text-primary-600">{{ authStore.user?.credits_remaining || 0 }}</span> credits
      </div>
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium">
          {{ initials }}
        </div>
        <button @click="authStore.logout(); $router.push('/login')" class="text-sm text-gray-500 hover:text-red-500 transition">
          Deconnexion
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const route = useRoute()

const pageTitle = computed(() => {
  const titles = { Dashboard: 'Tableau de bord', NewContent: 'Nouveau contenu', Result: 'Resultats', HistoryDetail: 'Detail' }
  return titles[route.name] || 'RepurposeAI'
})

const initials = computed(() => {
  const name = authStore.user?.name || ''
  return name.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 2)
})
</script>
