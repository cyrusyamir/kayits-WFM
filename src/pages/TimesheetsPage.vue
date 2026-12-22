<template>
  <div class="space-y-6 pb-10">
    <!-- Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="neo-card bg-neo-secondary p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Approved Hours</div>
        <div class="text-3xl font-black mt-1">22.5 hrs</div>
        <div class="text-[10px] font-bold uppercase mt-1">This month</div>
      </div>
      <div class="neo-card bg-neo-accent p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Pending Approval</div>
        <div class="text-3xl font-black mt-1">5.5 hrs</div>
        <div class="text-[10px] font-bold uppercase mt-1">1 entry awaiting QA</div>
      </div>
      <div class="neo-card bg-neo-muted p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Revisions Needed</div>
        <div class="text-3xl font-black mt-1">1</div>
        <div class="text-[10px] font-bold uppercase mt-1">TS-4068 · add guideline refs</div>
      </div>
    </div>

    <!-- Table -->
    <section class="neo-card p-0 overflow-hidden">
      <div class="border-b-4 border-black bg-neo-secondary px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <Clock :size="18" :stroke-width="3" />
          <h3 class="text-sm font-black uppercase tracking-wide">Timesheet Entries</h3>
        </div>
        <button class="neo-btn neo-btn-white !text-[10px] !py-1.5 !px-3" @click="modalOpen = true">
          <Plus :size="14" :stroke-width="3" /> Log Work
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b-4 border-black bg-white text-[10px] font-black uppercase tracking-widest">
              <th class="px-4 py-3">Ref</th>
              <th class="px-4 py-3">Date</th>
              <th class="px-4 py-3">Project</th>
              <th class="px-4 py-3">Quantity</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Work Description</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in timesheets" :key="row.id" class="border-b-2 border-black/15 hover:bg-neo-secondary/20 transition-colors">
              <td class="px-4 py-3 text-xs font-black">{{ row.id }}</td>
              <td class="px-4 py-3 text-xs font-bold whitespace-nowrap">{{ row.date }}</td>
              <td class="px-4 py-3 text-xs font-bold">{{ row.project }}</td>
              <td class="px-4 py-3 text-xs font-black whitespace-nowrap">{{ row.quantity }}</td>
              <td class="px-4 py-3"><StatusBadge :status="row.status" /></td>
              <td class="px-4 py-3 text-[11px] font-bold text-black/70">{{ row.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <NeoModal :open="modalOpen" title="Log Work / Timesheet" @close="modalOpen = false">
      <div class="space-y-4">
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Project</label>
          <select class="neo-input">
            <option v-for="a in assignments" :key="a.id">{{ a.title }}</option>
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-black uppercase mb-1.5">Date</label>
            <input type="date" class="neo-input" value="2026-12-22" />
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase mb-1.5">Work Type</label>
            <select class="neo-input"><option>Hours</option><option>Units</option></select>
          </div>
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Quantity</label>
          <input type="number" step="0.5" class="neo-input" placeholder="e.g. 5.5" />
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Work Description</label>
          <textarea rows="3" class="neo-input" placeholder="Describe completed work..." />
        </div>
      </div>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="modalOpen = false">Cancel</button>
        <button class="neo-btn" @click="modalOpen = false; showToast('Timesheet entry submitted for approval')">
          <Send :size="14" :stroke-width="3" /> Submit Entry
        </button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Clock, Plus, Send } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { timesheets, assignments } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const modalOpen = ref(false)
</script>
