<template>
  <div class="space-y-6 pb-10">
    <!-- Profile banner -->
    <section class="neo-card-lg bg-neo-secondary p-0 overflow-hidden relative">
      <div class="absolute inset-0 bg-halftone opacity-30 pointer-events-none" />
      <div class="relative p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
        <div class="w-24 h-24 border-4 border-black bg-neo-cream shadow-neo-md flex items-center justify-center text-4xl font-black shrink-0">
          {{ currentUser.initials }}
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="neo-sticker bg-neo-accent">{{ currentUser.contributorId }}</span>
            <span class="neo-badge bg-[#A7F3D0]"><ShieldCheck :size="12" :stroke-width="3" /> ACTIVE CONTRIBUTOR</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-black uppercase tracking-tight mt-3 leading-none">{{ currentUser.name }}</h2>
          <p class="text-xs font-bold uppercase mt-2">{{ currentUser.verificationLevel }} · Member since {{ currentUser.memberSince }}</p>
        </div>
        <button class="neo-btn neo-btn-white shrink-0" @click="editModal = true">
          <Pencil :size="14" :stroke-width="3" /> Edit Profile
        </button>
      </div>
    </section>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <!-- Left 2/3 -->
      <div class="xl:col-span-2 space-y-6">
        <!-- Personal details -->
        <section class="neo-card p-6">
          <div class="flex items-center gap-3 border-b-4 border-black pb-4 mb-5">
            <div class="border-[3px] border-black bg-neo-accent p-2"><User :size="18" :stroke-width="3" /></div>
            <h3 class="text-lg font-black uppercase tracking-tight">Personal &amp; Contact Details</h3>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div v-for="field in personalFields" :key="field.label" class="border-[3px] border-black bg-white p-3.5">
              <div class="text-[9px] font-black uppercase tracking-widest text-black/50">{{ field.label }}</div>
              <div class="text-sm font-black mt-1 break-words">{{ field.value }}</div>
            </div>
          </div>
        </section>

        <!-- Skills -->
        <section class="neo-card p-6">
          <div class="flex items-center gap-3 border-b-4 border-black pb-4 mb-5">
            <div class="border-[3px] border-black bg-neo-muted p-2"><Award :size="18" :stroke-width="3" /></div>
            <h3 class="text-lg font-black uppercase tracking-tight">Skills &amp; Languages</h3>
          </div>
          <div class="text-[10px] font-black uppercase tracking-widest text-black/50 mb-2">Professional Skills</div>
          <div class="flex flex-wrap gap-2 mb-5">
            <span v-for="skill in currentUser.skills" :key="skill" class="neo-badge bg-neo-secondary">{{ skill }}</span>
          </div>
          <div class="text-[10px] font-black uppercase tracking-widest text-black/50 mb-2">Languages</div>
          <div class="flex flex-wrap gap-2 mb-5">
            <span v-for="lang in currentUser.spokenLanguages" :key="lang" class="neo-badge bg-white">{{ lang }}</span>
          </div>
          <div class="border-[3px] border-black bg-neo-cream p-4">
            <div class="text-[10px] font-black uppercase tracking-widest text-black/50 mb-1">About</div>
            <p class="text-xs font-bold leading-relaxed">{{ currentUser.bio }}</p>
          </div>
        </section>

        <!-- Documents -->
        <section class="neo-card p-6">
          <div class="flex items-center justify-between border-b-4 border-black pb-4 mb-5">
            <div class="flex items-center gap-3">
              <div class="border-[3px] border-black bg-neo-secondary p-2"><FileText :size="18" :stroke-width="3" /></div>
              <h3 class="text-lg font-black uppercase tracking-tight">Verification Documents</h3>
            </div>
            <button class="text-[10px] font-black uppercase underline" @click="navigateTo('onboarding')">Manage →</button>
          </div>
          <div class="grid sm:grid-cols-2 gap-3">
            <div v-for="d in documents" :key="d.id" class="border-[3px] border-black bg-white p-3.5 flex items-start justify-between gap-2">
              <div>
                <div class="text-xs font-black uppercase">{{ d.name }}</div>
                <div class="text-[10px] font-bold text-black/60 mt-1">{{ d.uploaded }}</div>
              </div>
              <StatusBadge :status="d.status" />
            </div>
          </div>
        </section>
      </div>

      <!-- Right 1/3 -->
      <div class="space-y-6">
        <!-- Completion -->
        <section class="neo-card p-5 bg-neo-accent">
          <div class="text-[10px] font-black uppercase tracking-widest">PROFILE COMPLETION</div>
          <div class="text-5xl font-black mt-1">{{ currentUser.completionPercent }}%</div>
          <ProgressBar :value="currentUser.completionPercent" :color="'bg-neo-secondary'" class="mt-3" />
          <p class="text-[11px] font-bold mt-3">Upload your PAN / tax document to reach 100%.</p>
          <button class="neo-btn neo-btn-white w-full mt-3 !text-[10px]" @click="navigateTo('onboarding')">Complete Onboarding</button>
        </section>

        <!-- Account status -->
        <section class="neo-card p-5">
          <h3 class="text-sm font-black uppercase border-b-4 border-black pb-3 mb-4">Account Status</h3>
          <div class="space-y-3">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="uppercase text-black/60">Account</span>
              <StatusBadge status="Active" />
            </div>
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="uppercase text-black/60">Onboarding</span>
              <StatusBadge status="Under Review" />
            </div>
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="uppercase text-black/60">Eligibility</span>
              <span class="neo-badge bg-neo-secondary">Project-specific</span>
            </div>
          </div>
          <div class="border-t-[3px] border-black mt-4 pt-3 text-[10px] font-bold text-black/60 leading-relaxed">
            Profile approval and project eligibility are tracked separately. Some opportunities require project-specific assessments.
          </div>
        </section>

        <!-- Preferences -->
        <section class="neo-card p-5">
          <h3 class="text-sm font-black uppercase border-b-4 border-black pb-3 mb-4">Work Preferences</h3>
          <div class="space-y-3 text-xs font-bold">
            <div><div class="text-[9px] font-black uppercase text-black/50">Availability</div>{{ currentUser.availability }}</div>
            <div><div class="text-[9px] font-black uppercase text-black/50">Preferred Work Type</div>{{ currentUser.preferredWorkType }}</div>
            <div><div class="text-[9px] font-black uppercase text-black/50">Time Zone</div>{{ currentUser.timezone }}</div>
          </div>
        </section>
      </div>
    </div>

    <NeoModal :open="editModal" title="Edit Profile" @close="editModal = false">
      <div class="space-y-4">
        <div><label class="block text-[10px] font-black uppercase mb-1">Full Name</label><input class="neo-input" :value="currentUser.name" /></div>
        <div><label class="block text-[10px] font-black uppercase mb-1">Email</label><input class="neo-input" :value="currentUser.email" /></div>
        <div><label class="block text-[10px] font-black uppercase mb-1">Mobile Number</label><input class="neo-input" :value="currentUser.phone" /></div>
        <div><label class="block text-[10px] font-black uppercase mb-1">Availability</label><select class="neo-input"><option>30–40 hrs / week</option><option>Full-time</option><option>Part-time</option></select></div>
      </div>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="editModal = false">Cancel</button>
        <button class="neo-btn" @click="editModal = false; showToast('Profile updated (frontend demo)')">Save Changes</button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ShieldCheck, Pencil, User, Award, FileText } from '@lucide/vue'
import { navigateTo, showToast } from '@/lib/state'
import { currentUser, documents } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const editModal = ref(false)

const personalFields = [
  { label: 'Full Name', value: currentUser.name },
  { label: 'Email (Verified)', value: currentUser.email },
  { label: 'Mobile Number', value: currentUser.phone },
  { label: 'Country', value: currentUser.country },
  { label: 'City', value: currentUser.city },
  { label: 'Time Zone', value: currentUser.timezone },
  { label: 'Native Language', value: currentUser.nativeLanguage },
  { label: 'Availability', value: currentUser.availability },
]
</script>
