<template>
  <div class="space-y-6 pb-10">
    <!-- Summary strip -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="neo-card bg-neo-secondary p-4">
        <div class="text-[10px] font-black uppercase tracking-widest">Open Roles</div>
        <div class="text-3xl font-black mt-1">{{ opportunities.length }}</div>
      </div>
      <div class="neo-card bg-neo-accent p-4">
        <div class="text-[10px] font-black uppercase tracking-widest">Matched To Your Skills</div>
        <div class="text-3xl font-black mt-1">4</div>
      </div>
      <div class="neo-card bg-neo-muted p-4">
        <div class="text-[10px] font-black uppercase tracking-widest">Your Applications</div>
        <div class="text-3xl font-black mt-1">{{ applications.length }}</div>
      </div>
    </div>

    <!-- Filter bar -->
    <div class="neo-card p-4 flex flex-col md:flex-row gap-3 md:items-center">
      <div class="flex-1 flex items-center border-[3px] border-black bg-white px-3 py-2 focus-within:shadow-neo-sm">
        <Search :size="16" :stroke-width="3" class="mr-2" />
        <input v-model="localSearch" placeholder="Search by title, skill, or category..." class="bg-transparent outline-none text-xs font-bold w-full" />
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          class="border-[3px] border-black px-3 py-2 text-[10px] font-black uppercase tracking-wide transition-colors"
          :class="selectedCategory === cat ? 'bg-neo-accent shadow-neo-sm' : 'bg-white hover:bg-neo-secondary'"
          @click="selectedCategory = cat"
        >{{ cat }}</button>
      </div>
    </div>

    <div class="text-xs font-black uppercase tracking-widest text-black/60">
      SHOWING {{ filtered.length }} OPPORTUNITIES
    </div>

    <!-- Opportunities list -->
    <div v-if="filtered.length" class="grid grid-cols-1 xl:grid-cols-2 gap-5">
      <article v-for="op in filtered" :key="op.id" class="neo-card p-5 flex flex-col hover:shadow-neo-md transition-shadow">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2 py-1">{{ op.id }}</span>
            <span class="neo-badge bg-neo-muted text-[10px]">{{ op.category }}</span>
          </div>
          <StatusBadge :status="op.status" />
        </div>

        <h3 class="text-lg font-black uppercase tracking-tight leading-snug">{{ op.title }}</h3>
        <p class="text-xs font-bold text-black/75 mt-2 leading-relaxed">{{ op.summary }}</p>

        <div class="grid grid-cols-2 gap-3 my-4 py-3 border-y-[3px] border-black">
          <div>
            <div class="text-[9px] font-black uppercase tracking-widest text-black/50">Compensation</div>
            <div class="text-sm font-black uppercase mt-0.5">{{ op.compensation }}</div>
          </div>
          <div>
            <div class="text-[9px] font-black uppercase tracking-widest text-black/50">Deadline</div>
            <div class="text-sm font-black uppercase mt-0.5 flex items-center gap-1"><Calendar :size="13" :stroke-width="3" /> {{ op.deadline }}</div>
          </div>
          <div>
            <div class="text-[9px] font-black uppercase tracking-widest text-black/50">Duration</div>
            <div class="text-xs font-bold uppercase mt-0.5">{{ op.duration }} · {{ op.positions }} positions</div>
          </div>
          <div>
            <div class="text-[9px] font-black uppercase tracking-widest text-black/50">Location</div>
            <div class="text-xs font-bold uppercase mt-0.5">{{ op.location }}</div>
          </div>
        </div>

        <div class="mb-3">
          <div class="text-[9px] font-black uppercase tracking-widest text-black/50 mb-1.5">Required Skills</div>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="skill in op.requiredSkills" :key="skill" class="neo-badge bg-white text-[10px]">{{ skill }}</span>
          </div>
        </div>

        <div class="text-[10px] font-bold uppercase flex items-center gap-1.5 mb-4">
          <ShieldCheck :size="13" :stroke-width="3" /> Eligibility: {{ op.eligibility }}
        </div>

        <div class="mt-auto flex flex-wrap items-center justify-between gap-2">
          <span class="text-[10px] font-bold uppercase text-black/60">{{ op.requiredLanguages.join(' · ') }}</span>
          <div class="flex gap-2">
            <button class="neo-btn neo-btn-white !text-[10px] !py-2 !px-3" @click="openDetails(op)">Details</button>
            <button class="neo-btn !text-[10px] !py-2 !px-3" :disabled="appliedIds.includes(op.id)" @click="applyTo(op)">
              <Check v-if="appliedIds.includes(op.id)" :size="13" :stroke-width="3" />
              {{ appliedIds.includes(op.id) ? 'Applied' : 'Apply Now' }}
            </button>
          </div>
        </div>
      </article>
    </div>

    <div v-else class="neo-card p-10 text-center">
      <Search :size="36" :stroke-width="2" class="mx-auto mb-3" />
      <h3 class="text-lg font-black uppercase">No opportunities found</h3>
      <p class="text-xs font-bold mt-2">Try a different keyword or category.</p>
    </div>

    <!-- Details / Apply modal -->
    <NeoModal :open="!!selectedOp" :title="selectedOp?.title ?? ''" @close="selectedOp = null">
      <template v-if="selectedOp">
        <div class="flex flex-wrap gap-2 mb-4">
          <span class="neo-badge bg-neo-secondary">{{ selectedOp.id }}</span>
          <span class="neo-badge bg-neo-muted">{{ selectedOp.category }}</span>
          <StatusBadge :status="selectedOp.status" />
        </div>
        <p class="text-sm font-bold leading-relaxed mb-4">{{ selectedOp.summary }}</p>
        <div class="border-[3px] border-black bg-white p-4 space-y-2 text-xs font-bold mb-4">
          <div class="flex justify-between"><span class="uppercase text-black/60">Compensation</span><span>{{ selectedOp.compensation }}</span></div>
          <div class="flex justify-between"><span class="uppercase text-black/60">Type</span><span>{{ selectedOp.compensationType }}</span></div>
          <div class="flex justify-between"><span class="uppercase text-black/60">Duration</span><span>{{ selectedOp.duration }}</span></div>
          <div class="flex justify-between"><span class="uppercase text-black/60">Deadline</span><span>{{ selectedOp.deadline }}</span></div>
          <div class="flex justify-between"><span class="uppercase text-black/60">Eligibility</span><span>{{ selectedOp.eligibility }}</span></div>
        </div>
        <div class="text-[10px] font-black uppercase tracking-widest mb-2">Required Languages</div>
        <div class="flex flex-wrap gap-1.5 mb-5">
          <span v-for="lang in selectedOp.requiredLanguages" :key="lang" class="neo-badge bg-neo-secondary text-[10px]">{{ lang }}</span>
        </div>
        <div v-if="applying" class="border-[3px] border-black bg-neo-secondary p-4">
          <p class="text-xs font-black uppercase mb-3">Confirm application for {{ selectedOp.id }}</p>
          <label class="block text-[10px] font-black uppercase mb-1">Short note to the hiring team (optional)</label>
          <textarea v-model="applyNote" rows="3" class="neo-input text-xs" placeholder="I meet the language and annotation requirements..." />
        </div>
      </template>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="selectedOp = null; applying = false">Close</button>
        <button v-if="selectedOp && !applying && !appliedIds.includes(selectedOp.id)" class="neo-btn" @click="applying = true">
          <Send :size="14" :stroke-width="3" /> Start Application
        </button>
        <button v-if="applying" class="neo-btn neo-btn-yellow" @click="confirmApply">
          <Check :size="14" :stroke-width="3" /> Submit Application
        </button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, Calendar, ShieldCheck, Check, Send } from '@lucide/vue'
import { appState, showToast } from '@/lib/state'
import { opportunities, applications, type Opportunity } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const localSearch = ref('')
const selectedCategory = ref('All')
const selectedOp = ref<Opportunity | null>(null)
const applying = ref(false)
const applyNote = ref('')
const appliedIds = ref<string[]>(applications.map(a => a.opportunityId))

const categories = ['All', 'Audio Services', 'AI Data Services', 'Language Services', 'Video & Image', 'Data Collection']

const combinedQuery = computed(() => `${appState.searchQuery} ${localSearch.value}`.trim().toLowerCase())

const filtered = computed(() => opportunities.filter(op => {
  const matchesCategory = selectedCategory.value === 'All' || op.category === selectedCategory.value
  const matchesQuery = !combinedQuery.value ||
    `${op.title} ${op.summary} ${op.category} ${op.requiredSkills.join(' ')}`.toLowerCase().includes(combinedQuery.value)
  return matchesCategory && matchesQuery
}))

function openDetails(op: Opportunity) {
  selectedOp.value = op
  applying.value = false
  applyNote.value = ''
}

function applyTo(op: Opportunity) {
  openDetails(op)
  applying.value = true
}

function confirmApply() {
  if (selectedOp.value) {
    appliedIds.value.push(selectedOp.value.id)
    showToast(`Application submitted for ${selectedOp.value.id}`)
  }
  selectedOp.value = null
  applying.value = false
}
</script>
