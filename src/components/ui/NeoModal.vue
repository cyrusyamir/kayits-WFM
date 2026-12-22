<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" @click.self="$emit('close')">
      <div class="neo-card-lg w-full max-w-lg bg-neo-cream animate-neo-pop max-h-[90vh] overflow-y-auto">
        <div class="border-b-4 border-black bg-neo-secondary px-5 py-3 flex items-center justify-between">
          <h3 class="text-lg font-black uppercase tracking-tight">{{ title }}</h3>
          <button class="border-[3px] border-black bg-white p-1 hover:bg-neo-accent transition-colors" @click="$emit('close')" aria-label="Close">
            <X :size="18" :stroke-width="3" />
          </button>
        </div>
        <div class="p-6">
          <slot />
        </div>
        <div class="border-t-4 border-black px-5 py-3 flex justify-end gap-3 bg-white">
          <slot name="footer">
            <button class="neo-btn neo-btn-white" @click="$emit('close')">Close</button>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { X } from '@lucide/vue'

defineProps<{ open: boolean; title: string }>()
defineEmits(['close'])
</script>
