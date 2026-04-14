<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
    <PlatformCard
      v-for="gen in generations"
      :key="gen.id"
      :generation="gen"
      @save="$emit('save', $event)"
      @regenerate="$emit('regenerate', $event)"
    />
  </div>
</template>

<script setup>
import PlatformCard from './PlatformCard.vue'

defineProps({ generations: { type: Array, required: true } })
defineEmits(['save', 'regenerate'])
</script>
