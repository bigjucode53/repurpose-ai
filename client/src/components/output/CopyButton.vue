<template>
  <button
    @click="handleCopy"
    class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors"
    :class="copied ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
  >
    {{ copied ? 'Copie !' : 'Copier' }}
  </button>
</template>

<script setup>
import { ref } from 'vue'
import { useClipboard } from '../../composables/useClipboard'

const props = defineProps({ text: { type: String, required: true } })
const { copy } = useClipboard()
const copied = ref(false)

async function handleCopy() {
  const ok = await copy(props.text)
  if (ok) {
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
}
</script>
