<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 mb-2">Telecharger un PDF</label>
    <div
      @click="$refs.fileInput.click()"
      @dragover.prevent="dragging = true"
      @dragleave="dragging = false"
      @drop.prevent="onDrop"
      class="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors"
      :class="dragging ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'"
    >
      <input ref="fileInput" type="file" accept=".pdf" class="hidden" @change="onFileChange" />
      <div v-if="!file" class="text-gray-400">
        <p class="text-3xl mb-2">📄</p>
        <p class="text-sm font-medium">Glissez un PDF ici ou cliquez pour parcourir</p>
        <p class="text-xs mt-1">Max 10 Mo</p>
      </div>
      <div v-else class="text-gray-700">
        <p class="text-sm font-medium">{{ file.name }}</p>
        <p class="text-xs text-gray-400 mt-1">{{ (file.size / 1024 / 1024).toFixed(2) }} Mo</p>
      </div>
    </div>
    <div v-if="file" class="mt-3 flex justify-end">
      <button
        @click="$emit('submit', file)"
        class="px-5 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition"
      >
        Extraire le contenu
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineEmits(['submit'])
const file = ref(null)
const dragging = ref(false)

function onFileChange(e) { file.value = e.target.files[0] }
function onDrop(e) {
  dragging.value = false
  const f = e.dataTransfer.files[0]
  if (f && f.type === 'application/pdf') file.value = f
}
</script>
