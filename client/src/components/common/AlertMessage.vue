<template>
  <div class="rounded-lg p-4 text-sm" :class="classes">
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  message: { type: String, required: true },
  type: { type: String, default: 'info' }
})

const classes = computed(() => ({
  'bg-red-50 text-red-700 border border-red-200': props.type === 'error',
  'bg-green-50 text-green-700 border border-green-200': props.type === 'success',
  'bg-blue-50 text-blue-700 border border-blue-200': props.type === 'info',
  'bg-yellow-50 text-yellow-700 border border-yellow-200': props.type === 'warning',
}))
</script>
