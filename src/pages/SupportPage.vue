<template>
  <div class="space-y-6 pb-10">
    <!-- Help banner -->
    <section class="neo-card-lg bg-neo-accent p-6 relative overflow-hidden">
      <div class="absolute inset-0 bg-halftone opacity-30 pointer-events-none" />
      <div class="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <span class="neo-sticker bg-neo-secondary">SUPPORT DESK</span>
          <h2 class="text-3xl font-black uppercase tracking-tight mt-4 leading-none">Need a hand?</h2>
          <p class="text-sm font-bold mt-3 max-w-xl">Raise a ticket for account, profile, project instruction, submission, or payment queries.</p>
          <p class="text-xs font-bold mt-2">Direct email: <strong>{{ SITE.email }}</strong></p>
        </div>
        <button class="neo-btn neo-btn-white" @click="ticketModal = true">
          <Plus :size="16" :stroke-width="3" /> New Ticket
        </button>
      </div>
    </section>

    <!-- FAQ -->
    <section class="neo-card p-6">
      <h3 class="text-lg font-black uppercase border-b-4 border-black pb-4 mb-5">Quick Answers</h3>
      <div class="grid md:grid-cols-2 gap-4">
        <div v-for="faq in faqs" :key="faq.q" class="border-[3px] border-black bg-white p-4">
          <div class="text-xs font-black uppercase flex items-start gap-2">
            <HelpCircle :size="15" :stroke-width="3" class="shrink-0 mt-0.5" /> {{ faq.q }}
          </div>
          <p class="text-[11px] font-bold text-black/70 mt-2 leading-relaxed">{{ faq.a }}</p>
        </div>
      </div>
    </section>

    <!-- Tickets -->
    <section class="neo-card p-0 overflow-hidden">
      <div class="border-b-4 border-black bg-neo-secondary px-5 py-3.5 flex items-center gap-2">
        <LifeBuoy :size="18" :stroke-width="3" />
        <h3 class="text-sm font-black uppercase tracking-wide">Your Support Tickets</h3>
      </div>
      <div>
        <div v-for="t in supportTickets" :key="t.id" class="border-b-2 border-black/15 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="bg-black text-white text-[10px] font-black uppercase px-2 py-0.5">{{ t.id }}</span>
              <span class="neo-badge bg-white text-[10px]">{{ t.category }}</span>
              <StatusBadge :status="t.status" />
            </div>
            <div class="text-sm font-black uppercase mt-2">{{ t.subject }}</div>
            <div class="text-[10px] font-bold text-black/60 mt-1">Created {{ t.created }} · Last update {{ t.lastUpdate }}</div>
          </div>
          <button class="neo-btn neo-btn-white !text-[10px] !py-1.5 !px-3 shrink-0" @click="ticketModal = true">View Thread</button>
        </div>
      </div>
    </section>

    <NeoModal :open="ticketModal" title="Open Support Ticket" @close="ticketModal = false">
      <div class="space-y-4">
        <div>
          <label class="block text-[10px] font-black uppercase mb-1">Category</label>
          <select class="neo-input">
            <option>Account and login</option>
            <option>Profile and verification</option>
            <option>Applications</option>
            <option>Project instructions</option>
            <option>Work submissions</option>
            <option>Payments</option>
            <option>Technical problem</option>
          </select>
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1">Subject</label>
          <input class="neo-input" placeholder="Briefly describe your issue" />
        </div>
        <div>
          <label class="block text-[10px] font-black uppercase mb-1">Details</label>
          <textarea rows="4" class="neo-input" placeholder="Include relevant project or reference IDs..." />
        </div>
      </div>
      <template #footer>
        <button class="neo-btn neo-btn-white" @click="ticketModal = false">Cancel</button>
        <button class="neo-btn" @click="ticketModal = false; showToast('Support ticket created (frontend demo)')">
          <Send :size="14" :stroke-width="3" /> Submit Ticket
        </button>
      </template>
    </NeoModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { HelpCircle, LifeBuoy, Plus, Send } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { supportTickets } from '@/lib/dummyData'
import { SITE } from '@/lib/site'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import NeoModal from '@/components/ui/NeoModal.vue'

const ticketModal = ref(false)
const faqs = [
  { q: 'When can I start applying?', a: 'You can browse opportunities immediately. Final selection requires profile verification and any project-specific assessment.' },
  { q: 'How are earnings calculated?', a: 'Payable amounts are derived from approved hours or approved units multiplied by your assignment rate. Claimed and approved quantities stay separate.' },
  { q: 'How do I resubmit a rejected document?', a: 'Open Onboarding → Documents, choose the rejected item, and upload a new file. Previous decisions stay in the audit trail.' },
  { q: 'Are assessment results reusable?', a: 'Yes. Passed qualifications are stored separately from profile status and apply across eligible projects until expiry.' },
]
</script>
