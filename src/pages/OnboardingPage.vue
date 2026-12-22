<template>
  <div class="space-y-6 pb-10">
    <!-- Progress banner -->
    <section class="neo-card-lg bg-neo-secondary p-6 relative overflow-hidden">
      <div class="absolute inset-0 bg-halftone opacity-30 pointer-events-none" />
      <div class="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <span class="neo-sticker bg-neo-accent">STEP 4 OF 6 · DOCUMENTS</span>
          <h2 class="text-3xl font-black uppercase tracking-tight mt-4 leading-none">Almost there, {{ currentUser.firstName }}!</h2>
          <p class="text-sm font-bold mt-3 max-w-xl">Upload your PAN / tax document to finish payment setup. Your profile is otherwise verified and active.</p>
        </div>
        <div class="neo-card bg-white p-5 min-w-[220px] relative">
          <div class="text-[10px] font-black uppercase tracking-widest text-black/50">Profile Completion</div>
          <div class="text-5xl font-black tracking-tight mt-1">{{ currentUser.completionPercent }}%</div>
          <ProgressBar :value="currentUser.completionPercent" color="bg-neo-accent" class="mt-3" />
        </div>
      </div>
    </section>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <!-- Steps -->
      <section class="xl:col-span-2 neo-card p-6">
        <h3 class="text-lg font-black uppercase tracking-tight border-b-4 border-black pb-4 mb-5">Onboarding Checklist</h3>
        <div class="space-y-3">
          <div v-for="(step, idx) in onboardingSteps" :key="step.label"
            class="border-[3px] border-black p-4 flex items-start gap-4"
            :class="step.status === 'current' ? 'bg-neo-secondary shadow-neo-sm' : 'bg-white'">
            <div class="w-9 h-9 border-[3px] border-black flex items-center justify-center font-black shrink-0"
              :class="step.status === 'done' ? 'bg-[#A7F3D0]' : step.status === 'current' ? 'bg-neo-accent' : 'bg-white'">
              <Check v-if="step.status === 'done'" :size="18" :stroke-width="3.5" />
              <span v-else>{{ idx + 1 }}</span>
            </div>
            <div class="flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="text-sm font-black uppercase">{{ step.label }}</h4>
                <span v-if="step.status === 'current'" class="neo-badge bg-neo-accent text-[10px]">Action Needed</span>
              </div>
              <p class="text-xs font-bold text-black/70 mt-1">{{ step.description }}</p>
            </div>
            <button v-if="step.status === 'current'" class="neo-btn !text-[10px] !py-1.5 !px-3 shrink-0" @click="uploadModal = true">
              Upload
            </button>
          </div>
        </div>
      </section>

      <!-- Documents -->
      <section class="neo-card p-6">
        <div class="flex items-center gap-3 border-b-4 border-black pb-4 mb-5">
          <div class="border-[3px] border-black bg-neo-muted p-2"><FileText :size="18" :stroke-width="3" /></div>
          <h3 class="text-lg font-black uppercase tracking-tight leading-none">Documents</h3>
        </div>
        <div class="space-y-3">
          <div v-for="doc in documents" :key="doc.id" class="border-[3px] border-black bg-white p-3.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-black uppercase leading-tight">{{ doc.name }}</div>
                <div class="text-[10px] font-bold text-black/60 mt-1">{{ doc.type }} · {{ doc.uploaded }}</div>
              </div>
              <StatusBadge :status="doc.status" />
            </div>
            <button v-if="doc.status !== 'Approved'" class="text-[10px] font-black uppercase underline mt-2.5 flex items-center gap-1" @click="uploadModal = true">
              <Upload :size="12" :stroke-width="3" /> {{ doc.status === 'Not Submitted' ? 'Upload File' : 'Resubmit' }}
            </button>
          </div>
        </div>
        <div class="border-[3px] border-black bg-neo-cream p-3 mt-4 text-[10px] font-bold leading-relaxed">
          <Lock :size="13" :stroke-width="3" class="inline mr-1" />
          Documents are stored in private storage. Only authorized reviewers can access them.
        </div>
      </section>
    </div>

    <NeoModal :open="uploadModal" title="Upload Document" @close="uploadModal = false">
      <div class="space-y-4">
        <div>
          <label class="block text-[10px] font-black uppercase mb-1.5">Document Type</label>
          <select class="neo-input">
            <option>PAN / Tax Information</option>
            <option>Identity Proof</option>
            <option>Address Proof</option>
            <option>Bank Details</option>
          </select>
        </div>
        <label class="block border-4 border-dashed border-black bg-white p-8 text-center cursor-pointer hover:bg-neo-secondary/50 transition-colors">
          <Upload :size="28" :stroke-width="2.5" class="mx-auto mb-2" />
          <span class="text-xs font-black uppercase">Click to select a file</span>
          <span class="block text-[10px] font-bold text-black/60 mt-1">PDF, JPG or PNG · Max 10 MB</span>
          <input type="file" class="hidden" />
        </label>
        <p class="text-[10px] font-bold text-black/60">Frontend prototype — files are not uploaded or stored.</p>
      </div>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="uploadModal = false">Cancel</button>
        <button class="neo-btn" @click="uploadModal = false; showToast('Document submitted for admin review')">
          <Send :size="14" :stroke-width="3" /> Submit for Review
        </button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Check, FileText, Upload, Lock, Send } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { currentUser, onboardingSteps, documents } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const uploadModal = ref(false)
</script>
