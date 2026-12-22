<template>
  <div class="space-y-6 pb-10">
    <!-- Banner -->
    <section class="neo-card-lg bg-neo-muted p-6 relative overflow-hidden">
      <div class="absolute inset-0 bg-halftone opacity-25 pointer-events-none" />
      <div class="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span class="neo-sticker bg-neo-secondary">QUALIFICATION HUB</span>
          <h2 class="text-3xl font-black uppercase tracking-tight mt-4 leading-none">Skills &amp; Assessments</h2>
          <p class="text-sm font-bold mt-3 max-w-xl">Assessment results are stored separately from your profile status and are reusable across projects.</p>
        </div>
        <div class="neo-card bg-white p-4 flex gap-6 relative">
          <div><div class="text-[10px] font-black uppercase text-black/50">Passed</div><div class="text-3xl font-black">2</div></div>
          <div><div class="text-[10px] font-black uppercase text-black/50">Required</div><div class="text-3xl font-black">2</div></div>
        </div>
      </div>
    </section>

    <!-- Assessment cards -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-5">
      <article v-for="a in assessments" :key="a.id" class="neo-card p-5 flex flex-col">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2 py-1">{{ a.id }}</span>
            <span class="neo-badge bg-white text-[10px]">{{ a.category }}</span>
          </div>
          <StatusBadge :status="a.status" />
        </div>
        <h3 class="text-base font-black uppercase tracking-tight mt-3">{{ a.title }}</h3>
        <p class="text-xs font-bold text-black/70 mt-2 leading-relaxed flex-1">{{ a.description }}</p>
        <div class="grid grid-cols-3 gap-2 border-y-[3px] border-black my-4 py-3">
          <div><div class="text-[9px] font-black uppercase text-black/50">Score</div><div class="text-sm font-black">{{ a.score }}</div></div>
          <div><div class="text-[9px] font-black uppercase text-black/50">Completed</div><div class="text-[11px] font-bold">{{ a.date }}</div></div>
          <div><div class="text-[9px] font-black uppercase text-black/50">Valid Until</div><div class="text-[11px] font-bold">{{ a.validUntil }}</div></div>
        </div>
        <div class="flex justify-end">
          <button v-if="a.status === 'Not Started'" class="neo-btn !text-[10px] !py-2" @click="openTest(a)">
            <Play :size="13" :stroke-width="3" /> Start Assessment
          </button>
          <button v-else class="neo-btn neo-btn-white !text-[10px] !py-2" @click="openTest(a)">
            <Eye :size="13" :stroke-width="3" /> View Result
          </button>
        </div>
      </article>
    </div>

    <NeoModal :open="!!selected" :title="selected?.title ?? ''" @close="selected = null">
      <template v-if="selected">
        <div class="flex gap-2 mb-4"><StatusBadge :status="selected.status" /><span class="neo-badge bg-neo-secondary">{{ selected.category }}</span></div>
        <p class="text-sm font-bold mb-4">{{ selected.description }}</p>
        <div v-if="selected.status === 'Passed'" class="border-[3px] border-black bg-[#A7F3D0] p-4">
          <div class="flex items-center gap-2 font-black uppercase text-sm"><Check :size="18" :stroke-width="3" /> Qualification Passed</div>
          <p class="text-xs font-bold mt-2">Score: {{ selected.score }} · Valid until {{ selected.validUntil }}. Reviewed manually by KAYITS QA.</p>
        </div>
        <div v-else class="space-y-3">
          <div class="border-[3px] border-black bg-neo-secondary p-3 text-xs font-black uppercase">Instructions</div>
          <p class="text-xs font-bold leading-relaxed">This assessment is manually reviewed by a KAYITS evaluator. Submit your sample work and receive a pass/fail result with feedback. Estimated time: 45 minutes.</p>
          <label class="block border-4 border-dashed border-black bg-white p-6 text-center cursor-pointer hover:bg-neo-secondary/40">
            <Upload :size="24" :stroke-width="2.5" class="mx-auto mb-2" />
            <span class="text-xs font-black uppercase">Upload sample submission</span>
            <input type="file" class="hidden" />
          </label>
        </div>
      </template>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="selected = null">Close</button>
        <button v-if="selected && selected.status !== 'Passed'" class="neo-btn" @click="selected = null; showToast('Assessment submitted for manual review')">
          <Send :size="14" :stroke-width="3" /> Submit Assessment
        </button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Play, Eye, Check, Upload, Send } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { assessments, type Assessment } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const selected = ref<Assessment | null>(null)
function openTest(a: Assessment) { selected.value = a }
</script>
