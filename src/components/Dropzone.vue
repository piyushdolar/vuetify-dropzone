<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: File | null
    size?: number
  }>(),
  {
    modelValue: null,
    size: 5,
  },
)

const emit = defineEmits<{
  'update:modelValue': [file: File | null]
}>()

const dragging = ref(false)
const selectedFile = computed(() => props.modelValue)

function calculateFileSize(size: number) {
  return `${(size / 1_000_000).toFixed(2)}MB`
}

function onChange(event: Event | DragEvent) {
  const files =
    event instanceof DragEvent
      ? event.dataTransfer?.files
      : (event.target as HTMLInputElement).files

  if (!files?.length) {
    dragging.value = false
    return
  }

  createFile(files[0])
}

function createFile(file: File) {
  if (file.size > props.size * 1_000_000) {
    window.alert(`Please choose a file no larger than ${props.size}MB.`)
    dragging.value = false
    return
  }

  dragging.value = false
  emit('update:modelValue', file)
}

function removeFile() {
  emit('update:modelValue', null)
}
</script>

<template>
  <v-card elevation="0" class="my-2">
    <v-card-text
      v-if="!selectedFile"
      :class="['drop-zone', 'py-3', { overlay: dragging }]"
      @dragenter="dragging = true"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onChange"
    >
      <div class="d-flex justify-center align-center">
        <v-icon size="large" start>mdi-cloud-upload-outline</v-icon>
        <span>
          Drop file or click to upload
          <br />
          Maximum file size: {{ size }}MB
        </span>
      </div>
      <input type="file" aria-label="Choose a file" @change="onChange" />
    </v-card-text>

    <v-card-text v-else class="drop-zone">
      <div class="d-flex align-center">
        <v-icon size="x-large" start>mdi-file-outline</v-icon>
        <span class="ml-3">
          <span>
            File name: {{ selectedFile.name }}
            <br />
            Size: {{ calculateFileSize(selectedFile.size) }}
          </span>
          <v-btn class="mt-2" color="error" size="x-small" @click="removeFile">
            Remove
          </v-btn>
        </span>
        <v-icon end color="success" class="ml-auto">
          mdi-cloud-check-outline
        </v-icon>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped lang="scss">
.drop-zone {
  position: relative;
  border: 5px dashed #eee;
  transition: border-color 160ms ease, background-color 160ms ease;

  &:hover,
  &.overlay {
    border-color: #2e94c4;
  }

  &.overlay {
    background: rgb(46 148 196 / 18%);
  }
}

.drop-zone input {
  position: absolute;
  cursor: pointer;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
}
</style>
