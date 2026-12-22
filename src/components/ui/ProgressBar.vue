<template>
  <div>
    <div v-if="label" class="flex items-center justify-between mb-1.5">
      <span class="text-xs font-black uppercase tracking-wide">{{ label }}</span>
      <span class="text-xs font-black">{{ value }}%</span>
    </div>
    <div class="w-full border-[3px] border-black bg-white h-4 overflow-hidden">
      <div
        class="h-full border-r-[3px] border-black transition-all duration-300"
        :class="color"
        :style="{ width: `${Math.min(100, Math.max(0, value))}%` }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  value: number
  label?: string
  color?: string
}>(), {
  color: 'bg-neo-accent',
})
</script>
