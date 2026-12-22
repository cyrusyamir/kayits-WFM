<template>
  <div class="space-y-6 pb-10">
    <!-- Earnings summary -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      <div class="neo-card bg-neo-accent p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Total Approved</div>
        <div class="text-3xl font-black mt-1">$1,240</div>
        <div class="text-[10px] font-bold uppercase mt-1">Lifetime earnings</div>
      </div>
      <div class="neo-card bg-neo-secondary p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Approved For Payment</div>
        <div class="text-3xl font-black mt-1">$240</div>
        <div class="text-[10px] font-bold uppercase mt-1">1 record awaiting transfer</div>
      </div>
      <div class="neo-card bg-neo-muted p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Pending Work Approval</div>
        <div class="text-3xl font-black mt-1">$325</div>
        <div class="text-[10px] font-bold uppercase mt-1">6.5 hrs in QA review</div>
      </div>
      <div class="neo-card bg-[#A7F3D0] p-5">
        <div class="text-[10px] font-black uppercase tracking-widest">Total Paid</div>
        <div class="text-3xl font-black mt-1">$1,000</div>
        <div class="text-[10px] font-bold uppercase mt-1">1 completed transfer</div>
      </div>
    </div>

    <!-- Chart-like bars (pure CSS dummy data) -->
    <section class="neo-card p-6">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b-4 border-black pb-4 mb-6">
        <div>
          <h3 class="text-lg font-black uppercase tracking-tight leading-none">Monthly Earnings</h3>
          <p class="text-[11px] font-bold uppercase text-black/60 mt-1">Approved payable amounts by month (illustrative)</p>
        </div>
        <span class="neo-badge bg-neo-secondary">USD</span>
      </div>
      <div class="flex items-end gap-4 sm:gap-8 h-52 pt-4 pb-1 border-b-4 border-black">
        <div v-for="m in monthly" :key="m.month" class="flex-1 flex flex-col items-center justify-end h-full gap-2">
          <div class="text-[10px] font-black uppercase">{{ m.amount }}</div>
          <div class="w-full max-w-[70px] border-[3px] border-black transition-all hover:brightness-95" :class="m.color" :style="{ height: m.height }" />
        </div>
      </div>
      <div class="flex gap-4 sm:gap-8 mt-3">
        <div v-for="m in monthly" :key="m.month" class="flex-1 text-center text-[10px] font-black uppercase">{{ m.month }}</div>
      </div>
    </section>

    <!-- Payment history -->
    <section class="neo-card p-0 overflow-hidden">
      <div class="border-b-4 border-black bg-neo-secondary px-5 py-3.5 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Wallet :size="18" :stroke-width="3" />
          <h3 class="text-sm font-black uppercase tracking-wide">Payment Records</h3>
        </div>
        <button class="neo-btn neo-btn-white !text-[10px] !py-1.5 !px-3" @click="showToast('Payment statement CSV download queued (demo)')">
          <Download :size="13" :stroke-width="3" /> Export CSV
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b-4 border-black bg-white text-[10px] font-black uppercase tracking-widest">
              <th class="px-4 py-3">Ref</th>
              <th class="px-4 py-3">Date</th>
              <th class="px-4 py-3">Project</th>
              <th class="px-4 py-3">Calculation Basis</th>
              <th class="px-4 py-3">Amount</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Transaction Ref</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in payments" :key="p.id" class="border-b-2 border-black/15 hover:bg-neo-secondary/20">
              <td class="px-4 py-3 text-xs font-black">{{ p.id }}</td>
              <td class="px-4 py-3 text-xs font-bold whitespace-nowrap">{{ p.date }}</td>
              <td class="px-4 py-3 text-xs font-bold">{{ p.project }}</td>
              <td class="px-4 py-3 text-[11px] font-bold text-black/70">{{ p.basis }}</td>
              <td class="px-4 py-3 text-sm font-black whitespace-nowrap">{{ p.amount }}</td>
              <td class="px-4 py-3"><StatusBadge :status="p.status" /></td>
              <td class="px-4 py-3 text-[11px] font-bold">{{ p.reference ?? '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="border-t-[3px] border-black bg-white p-4 text-[10px] font-bold text-black/60">
        Payments are processed manually by KAYITS Finance through verified banking channels. No automated payouts in MVP.
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Wallet, Download } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { payments } from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'

const monthly = [
  { month: 'Aug', amount: '$180', height: '22%', color: 'bg-neo-muted' },
  { month: 'Sep', amount: '$310', height: '38%', color: 'bg-neo-secondary' },
  { month: 'Oct', amount: '$260', height: '32%', color: 'bg-neo-muted' },
  { month: 'Nov', amount: '$490', height: '60%', color: 'bg-neo-secondary' },
  { month: 'Dec', amount: '$750', height: '90%', color: 'bg-neo-accent' },
]
</script>
