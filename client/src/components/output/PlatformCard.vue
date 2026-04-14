<template>
  <div class="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
    <div class="flex items-center justify-between px-4 py-3 border-b" :class="platformConfig.bgLight">
      <div class="flex items-center gap-2">
        <span class="text-xl">{{ platformConfig.icon }}</span>
        <h3 class="font-semibold text-sm" :class="platformConfig.textColor">{{ platformConfig.label }}</h3>
      </div>
      <div class="flex items-center gap-1">
        <button
          @click="editing = !editing"
          class="p-1.5 text-gray-400 hover:text-gray-600 rounded transition"
          :title="editing ? 'Annuler' : 'Modifier'"
        >
          {{ editing ? '✕' : '✏️' }}
        </button>
        <button
          @click="$emit('regenerate', generation.platform)"
          class="p-1.5 text-gray-400 hover:text-primary-600 rounded transition"
          title="Regenerer"
        >
          🔄
        </button>
      </div>
    </div>

    <div class="p-4">
      <ContentEditor
        v-if="editing"
        :text="displayText"
        @save="onSave"
        @cancel="editing = false"
      />
      <div v-else>
        <p class="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{{ displayText }}</p>
        <div v-if="generation.hashtags" class="mt-3 flex flex-wrap gap-1">
          <span
            v-for="tag in hashtagList"
            :key="tag"
            class="text-xs px-2 py-0.5 rounded-full"
            :class="platformConfig.bgLight + ' ' + platformConfig.textColor"
          >
            #{{ tag }}
          </span>
        </div>
        <div v-if="metadata.subject_line" class="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-500">
          <strong>Objet :</strong> {{ metadata.subject_line }}
        </div>
      </div>
    </div>

    <div class="px-4 py-2 border-t border-gray-100 flex justify-between items-center">
      <span class="text-xs text-gray-400">{{ displayText.length }} chars</span>
      <CopyButton :text="fullCopyText" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { platforms } from '../../utils/platforms'
import ContentEditor from './ContentEditor.vue'
import CopyButton from './CopyButton.vue'

const props = defineProps({ generation: { type: Object, required: true } })
const emit = defineEmits(['save', 'regenerate'])

const editing = ref(false)
const platformConfig = computed(() => platforms[props.generation.platform] || {})

const displayText = computed(() =>
  props.generation.is_edited && props.generation.edited_text
    ? props.generation.edited_text
    : props.generation.generated_text
)

const hashtagList = computed(() => {
  if (!props.generation.hashtags) return []
  return props.generation.hashtags.split(' ').filter(Boolean).map(h => h.replace(/^#/, ''))
})

const metadata = computed(() => {
  try { return JSON.parse(props.generation.metadata_json || '{}') } catch { return {} }
})

const fullCopyText = computed(() => {
  let text = displayText.value
  if (hashtagList.value.length) text += '\n\n' + hashtagList.value.map(h => '#' + h).join(' ')
  return text
})

function onSave(text) {
  emit('save', { id: props.generation.id, text })
  editing.value = false
}
</script>
