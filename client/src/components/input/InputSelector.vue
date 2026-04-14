<template>
  <div class="flex gap-2 mb-6">
    <button
      v-for="opt in options"
      :key="opt.key"
      @click="$emit('select', opt.key)"
      class="px-4 py-2 rounded-lg text-sm font-medium transition-all"
      :class="selected === opt.key
        ? 'bg-primary-600 text-white shadow-sm'
        : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'"
    >
      <span class="mr-1.5">{{ opt.icon }}</span>{{ opt.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  selected: { type: String, required: true }
})
defineEmits(['select'])

const options = [
  { key: 'text', icon: '📝', label: 'Texte' },
  { key: 'url', icon: '🔗', label: 'URL' },
  { key: 'pdf', icon: '📄', label: 'PDF' },
  { key: 'youtube', icon: '▶️', label: 'YouTube' },
]
</script>
