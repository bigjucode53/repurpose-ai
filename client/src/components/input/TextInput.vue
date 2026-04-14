<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 mb-2">Collez votre article ou texte</label>
    <textarea
      v-model="text"
      rows="12"
      class="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-y"
      placeholder="Collez ici le texte de votre article, post de blog, communiqué de presse..."
    ></textarea>
    <div class="flex justify-between items-center mt-2">
      <span class="text-xs text-gray-400">{{ text.length }} caractères (minimum 50)</span>
      <button
        @click="$emit('submit', text)"
        :disabled="text.length < 50"
        class="px-5 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        Analyser le contenu
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineEmits(['submit'])
const text = ref('')
</script>
