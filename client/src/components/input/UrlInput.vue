<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 mb-2">URL de l'article a scraper</label>
    <div class="flex gap-3">
      <input
        v-model="url"
        type="url"
        class="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        placeholder="https://example.com/mon-article"
      />
      <button
        @click="$emit('submit', url)"
        :disabled="!isValid"
        class="px-5 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap"
      >
        Extraire le contenu
      </button>
    </div>
    <p class="text-xs text-gray-400 mt-2">L'article sera automatiquement scrape et analyse</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

defineEmits(['submit'])
const url = ref('')
const isValid = computed(() => {
  try { new URL(url.value); return true } catch { return false }
})
</script>
