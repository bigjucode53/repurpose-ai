<template>
  <div>
    <textarea
      v-model="editedText"
      rows="8"
      class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-y"
    ></textarea>
    <div class="flex justify-between items-center mt-2">
      <span class="text-xs text-gray-400">{{ editedText.length }} caractères</span>
      <div class="flex gap-2">
        <button @click="$emit('cancel')" class="px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 transition">
          Annuler
        </button>
        <button
          @click="$emit('save', editedText)"
          class="px-4 py-1.5 bg-primary-600 text-white text-xs font-medium rounded-md hover:bg-primary-700 transition"
        >
          Sauvegarder
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({ text: { type: String, required: true } })
defineEmits(['save', 'cancel'])
const editedText = ref(props.text)
</script>
