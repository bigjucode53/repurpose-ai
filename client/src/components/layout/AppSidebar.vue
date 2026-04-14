<template>
  <aside class="fixed left-0 top-0 bottom-0 w-64 bg-gray-900 text-white flex flex-col z-50">
    <div class="p-5 border-b border-gray-700">
      <h1 class="text-xl font-bold tracking-tight">
        <span class="text-primary-400">Repurpose</span><span class="text-white">AI</span>
      </h1>
      <p class="text-xs text-gray-400 mt-1">Repurposing de contenu par IA</p>
    </div>
    <nav class="flex-1 py-4">
      <router-link
        v-for="item in menuItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
        :class="$route.path === item.to ? 'bg-gray-800 text-white border-r-2 border-primary-400' : 'text-gray-400 hover:text-white hover:bg-gray-800'"
      >
        <span class="text-lg">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </router-link>
    </nav>
    <div class="p-4 border-t border-gray-700 text-xs text-gray-500">
      v1.0.0 — Powered by Claude
    </div>
  </aside>
</template>

<script setup>
const menuItems = [
  { to: '/', icon: '📊', label: 'Tableau de bord' },
  { to: '/new', icon: '✨', label: 'Nouveau contenu' },
]
</script>
