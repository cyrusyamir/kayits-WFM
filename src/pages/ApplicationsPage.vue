<template>
  <div class="space-y-6 pb-10">
    <!-- Summary -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="s in summary" :key="s.label" class="neo-card p-4" :class="s.color">
        <div class="text-[10px] font-black uppercase tracking-widest">{{ s.label }}</div>
        <div class="text-3xl font-black mt-1">{{ s.value }}</div>
      </div>
    </div>

    <!-- Filter tabs -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="border-[3px] border-black px-4 py-2 text-[11px] font-black uppercase tracking-wide transition-colors"
        :class="activeTab === tab ? 'bg-neo-accent shadow-neo-sm' : 'bg-white hover:bg-neo-secondary'"
        @click="activeTab = tab"
      >{{ tab }}</button>
    </div>

    <!-- Application cards -->
    <div class="space-y-4">
      <article v-for="app in filtered" :key="app.id" class="neo-card p-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 border-[3px] border-black bg-neo-secondary flex items-center justify-center font-black text-sm shrink-0">
              {{ app.reference.split('-').pop() }}
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2 py-0.5">{{ app.reference }}</span>
                <StatusBadge :status="app.status" />
              </div>
              <h3 class="text-base font-black uppercase tracking-tight mt-2">{{ app.title }}</h3>
              <p class="text-xs font-bold text-black/70 mt-1">{{ app.note }}</p>
              <div class="text-[10px] font-black uppercase text-black/50 mt-2">Applied on {{ app.appliedOn }} · Opportunity {{ app.opportunityId }}</div>
            </div>
          </div>
          <div class="flex gap-2 shrink-0">
            <button class="neo-btn neo-btn-white !text-[10px] !py-2" @click="navigateTo('opportunities')">View Role</button>
            <button v-if="app.status === 'Assessment Pending'" class="neo-btn !text-[10px] !py-2" @click="navigateTo('assessments')">
              Take Assessment
            </button>
          </div>
        </div>
      </article>
    </div>

    <div v-if="!filtered.length" class="neo-card p-10 text-center text-xs font-black uppercase">
      No applications in this category.
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { navigateTo } from '@/lib/state'
import { applications } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const activeTab = ref('All')
const tabs = ['All', 'Approved', 'Shortlisted', 'Assessment Pending', 'Rejected']

const summary = [
  { label: 'Total Applied', value: applications.length, color: 'bg-neo-secondary' },
  { label: 'Approved', value: applications.filter(a => a.status === 'Approved').length, color: 'bg-[#A7F3D0]' },
  { label: 'In Progress', value: applications.filter(a => ['Under Review', 'Shortlisted', 'Assessment Pending'].includes(a.status)).length, color: 'bg-neo-muted' },
  { label: 'Action Required', value: applications.filter(a => a.status === 'Assessment Pending').length, color: 'bg-neo-accent' },
]

const filtered = computed(() => activeTab.value === 'All'
  ? applications
  : applications.filter(a => a.status === activeTab.value))
</script>
