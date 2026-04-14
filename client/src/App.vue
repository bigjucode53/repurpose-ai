<template>
  <div class="min-h-screen bg-gray-50">
    <AppHeader v-if="authStore.isAuthenticated" />
    <div :class="authStore.isAuthenticated ? 'flex' : ''">
      <AppSidebar v-if="authStore.isAuthenticated" />
      <main :class="authStore.isAuthenticated ? 'flex-1 p-6 ml-64' : 'w-full'">
        <router-view />
      </main>
    </div>
    <Teleport to="body">
      <div v-if="toast.visible" class="fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-white text-sm transition-all"
        :class="toast.type === 'success' ? 'bg-green-500' : toast.type === 'error' ? 'bg-red-500' : 'bg-blue-500'">
        {{ toast.message }}
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth'
import { useToast } from './composables/useToast'
import AppHeader from './components/layout/AppHeader.vue'
import AppSidebar from './components/layout/AppSidebar.vue'

const authStore = useAuthStore()
const { toast } = useToast()
</script>
