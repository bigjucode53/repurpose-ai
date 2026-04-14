<template>
  <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg text-lg" :class="platform.bgLight">
    {{ platform.icon }}
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { platforms } from '../../utils/platforms'

const props = defineProps({ name: { type: String, required: true } })
const platform = computed(() => platforms[props.name] || { icon: '📄', bgLight: 'bg-gray-50' })
</script>
