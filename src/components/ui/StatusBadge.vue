<template>
  <span class="neo-badge" :class="badgeClass">
    <component :is="iconComp" v-if="iconComp" :size="12" :stroke-width="3" />
    {{ status }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Check, Clock, AlertCircle, X, Circle, Play, Upload } from '@lucide/vue'

const props = defineProps<{ status: string }>()

const styleMap: Record<string, { bg: string; icon: any }> = {
  'Active': { bg: 'bg-[#A7F3D0]', icon: Check },
  'Approved': { bg: 'bg-[#A7F3D0]', icon: Check },
  'Passed': { bg: 'bg-[#A7F3D0]', icon: Check },
  'Paid': { bg: 'bg-[#A7F3D0]', icon: Check },
  'Done': { bg: 'bg-[#A7F3D0]', icon: Check },
  'Resolved': { bg: 'bg-[#A7F3D0]', icon: Check },
  'In Progress': { bg: 'bg-neo-secondary', icon: Play },
  'Under Review': { bg: 'bg-neo-secondary', icon: Clock },
  'Pending': { bg: 'bg-neo-secondary', icon: Clock },
  'Pending Approval': { bg: 'bg-neo-secondary', icon: Clock },
  'Shortlisted': { bg: 'bg-neo-muted', icon: Upload },
  'Approved for Payment': { bg: 'bg-neo-muted', icon: Check },
  'Assessment Pending': { bg: 'bg-neo-muted', icon: Circle },
  'Open': { bg: 'bg-white', icon: Circle },
  'Closing Soon': { bg: 'bg-neo-accent', icon: AlertCircle },
  'Revision Required': { bg: 'bg-neo-accent', icon: AlertCircle },
  'Resubmission Required': { bg: 'bg-neo-accent', icon: AlertCircle },
  'Rejected': { bg: 'bg-neo-accent', icon: X },
  'Not Submitted': { bg: 'bg-white', icon: Circle },
  'Not Started': { bg: 'bg-white', icon: Circle },
}

const badgeClass = computed(() => styleMap[props.status]?.bg ?? 'bg-white')
const iconComp = computed(() => styleMap[props.status]?.icon ?? null)
</script>
