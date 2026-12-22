<template>
  <div class="space-y-6 pb-10">
    <!-- Project tabs -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="a in assignments"
        :key="a.id"
        class="border-[3px] border-black px-4 py-2.5 text-[11px] font-black uppercase tracking-wide transition-all"
        :class="selectedId === a.id ? 'bg-neo-accent shadow-neo-sm' : 'bg-white hover:bg-neo-secondary'"
        @click="selectedId = a.id"
      >
        {{ a.projectId }} · {{ a.title.split('—')[0].trim() }}
      </button>
    </div>

    <template v-if="active">
      <!-- Assignment header -->
      <section class="neo-card-lg p-6 bg-neo-secondary relative overflow-hidden">
        <div class="absolute inset-0 bg-halftone opacity-30 pointer-events-none" />
        <div class="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
          <div>
            <div class="flex items-center gap-2 flex-wrap mb-3">
              <span class="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2 py-1">{{ active.projectId }}</span>
              <span class="bg-white border-[3px] border-black text-[10px] font-black uppercase px-2 py-0.5">{{ active.id }}</span>
              <StatusBadge :status="active.status" />
            </div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none">{{ active.title }}</h2>
            <p class="text-xs font-bold mt-2">{{ active.clientRef }} · {{ active.rate }}</p>
            <p class="text-[11px] font-bold uppercase mt-1">Assigned Manager: {{ active.manager }}</p>
          </div>
          <div class="neo-card p-4 bg-white shrink-0 min-w-[190px]">
            <div class="text-[10px] font-black uppercase tracking-widest text-black/50">Submission Deadline</div>
            <div class="text-xl font-black uppercase mt-1 flex items-center gap-2">
              <Calendar :size="18" :stroke-width="3" /> {{ active.dueDate }}
            </div>
            <button class="neo-btn !text-[10px] !py-2 w-full mt-3" @click="showSubmit = true">
              <Upload :size="14" :stroke-width="3" /> Submit Work
            </button>
          </div>
        </div>
        <div class="relative mt-5">
          <ProgressBar :value="active.progress" :label="`${active.completedUnits} of ${active.assignedUnits} completed`" color="bg-neo-accent" />
        </div>
      </section>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <!-- Tasks -->
        <section class="xl:col-span-2 neo-card p-6">
          <div class="flex items-center gap-3 border-b-4 border-black pb-4 mb-5">
            <div class="border-[3px] border-black bg-neo-muted p-2"><ListChecks :size="18" :stroke-width="3" /></div>
            <div>
              <h3 class="text-lg font-black uppercase tracking-tight leading-none">Assigned Tasks</h3>
              <p class="text-[11px] font-bold uppercase text-black/60 mt-1">{{ active.tasks.length }} task batches in this assignment</p>
            </div>
          </div>
          <div class="space-y-3">
            <div v-for="task in active.tasks" :key="task.id" class="flex items-center gap-3 border-[3px] border-black bg-white p-3.5">
              <div
                class="w-8 h-8 border-[3px] border-black flex items-center justify-center shrink-0 font-black"
                :class="task.status === 'Done' ? 'bg-[#A7F3D0]' : task.status === 'In Progress' ? 'bg-neo-secondary' : 'bg-white'"
              >
                <Check v-if="task.status === 'Done'" :size="16" :stroke-width="3.5" />
                <Play v-else-if="task.status === 'In Progress'" :size="14" :stroke-width="3" />
                <Circle v-else :size="12" :stroke-width="3" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-xs font-black uppercase">{{ task.name }}</div>
                <div class="text-[10px] font-bold text-black/60 mt-0.5">{{ task.units }}</div>
              </div>
              <StatusBadge :status="task.status" />
            </div>
          </div>
        </section>

        <!-- Instructions -->
        <section class="neo-card p-6">
          <div class="flex items-center gap-3 border-b-4 border-black pb-4 mb-5">
            <div class="border-[3px] border-black bg-neo-secondary p-2"><BookOpen :size="18" :stroke-width="3" /></div>
            <h3 class="text-lg font-black uppercase tracking-tight leading-none">Instructions</h3>
          </div>
          <ol class="space-y-3">
            <li v-for="(line, idx) in active.instructions" :key="idx" class="flex items-start gap-3">
              <span class="w-6 h-6 border-[3px] border-black bg-neo-accent flex items-center justify-center font-black text-[10px] shrink-0">{{ idx + 1 }}</span>
              <p class="text-[11px] font-bold leading-relaxed">{{ line }}</p>
            </li>
          </ol>
          <div class="border-t-[3px] border-black mt-5 pt-4">
            <button class="neo-btn neo-btn-yellow w-full !text-[10px]" @click="showSubmit = true">
              <Upload :size="14" :stroke-width="3" /> New Submission
            </button>
          </div>
        </section>
      </div>
    </template>

    <!-- Submit work modal -->
    <NeoModal :open="showSubmit" title="Submit Work" @close="showSubmit = false">
      <div class="space-y-4">
        <div class="border-[3px] border-black bg-neo-secondary p-3 text-xs font-black uppercase">
          {{ active?.projectId }} · {{ active?.title }}
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Task Batch</label>
          <select class="neo-input">
            <option v-for="t in active?.tasks" :key="t.id">{{ t.name }}</option>
          </select>
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Submission Type</label>
          <select class="neo-input">
            <option>File Upload</option>
            <option>Text Entry</option>
            <option>URL Submission</option>
          </select>
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Submitted Quantity (valid hours)</label>
          <input type="number" class="neo-input" placeholder="e.g. 5.5" />
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Notes for QA Reviewer</label>
          <textarea rows="3" class="neo-input" placeholder="Self-inspection completed at 98% accuracy..." />
        </div>
        <label class="flex items-start gap-2 text-[11px] font-bold cursor-pointer">
          <input type="checkbox" class="w-4 h-4 accent-black mt-0.5" />
          I confirm self-inspection is complete and work follows project guidelines.
        </label>
      </div>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="showSubmit = false">Cancel</button>
        <button class="neo-btn" @click="showSubmit = false; showToast('Submission sent to QA review queue')">
          <Send :size="14" :stroke-width="3" /> Submit to QA
        </button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Calendar, Upload, ListChecks, BookOpen, Check, Play, Circle, Send } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { assignments } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const selectedId = ref(assignments[0].id)
const showSubmit = ref(false)
const active = computed(() => assignments.find(a => a.id === selectedId.value) ?? assignments[0])
</script>
