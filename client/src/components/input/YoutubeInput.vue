<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 mb-2">URL de la video YouTube</label>
    <div class="flex gap-3">
      <input
        v-model="url"
        type="url"
        class="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        placeholder="https://www.youtube.com/watch?v=..."
      />
      <button
        @click="$emit('submit', url)"
        :disabled="!isValid"
        class="px-5 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap"
      >
        Extraire la transcription
      </button>
    </div>
    <p class="text-xs text-gray-400 mt-2">La transcription de la video sera automatiquement extraite</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

defineEmits(['submit'])
const url = ref('')
const isValid = computed(() => /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/.test(url.value))
</script>
