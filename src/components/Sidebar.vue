<template>
  <aside class="w-[272px] shrink-0 border-r-4 border-black bg-neo-cream flex flex-col min-h-screen">
    <!-- Brand header — matches Topbar h-[72px] for a continuous border line -->
    <div class="h-[72px] shrink-0 border-b-4 border-black bg-neo-secondary px-5 flex items-center">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 border-4 border-black bg-white shadow-neo-sm flex items-center justify-center shrink-0">
          <span class="text-3xl font-black leading-none tracking-tighter">K</span>
        </div>
        <div>
          <div class="text-xl font-black uppercase leading-[0.95] tracking-tight">KAYITS &amp; CO.</div>
          <div class="text-[10px] font-black uppercase tracking-widest mt-1">WORKFORCE PORTAL</div>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto py-5 px-3">
      <div v-for="section in NAV_SECTIONS" :key="section.title" class="mb-6">
        <div class="text-[10px] font-black uppercase tracking-widest text-black/50 px-3 mb-2">
          {{ section.title }}
        </div>
        <div class="space-y-1.5">
          <button
            v-for="item in section.items"
            :key="item.key"
            class="w-full flex items-center gap-3 px-3 py-2.5 text-left font-black uppercase text-xs tracking-wide border-[3px] transition-all duration-100"
            :class="appState.currentPage === item.key
              ? 'border-black bg-neo-accent shadow-neo-sm translate-x-0'
              : 'border-transparent hover:border-black hover:bg-neo-secondary/60'"
            @click="navigateTo(item.key)"
          >
            <component :is="getIcon(item.icon)" :size="17" :stroke-width="2.5" />
            <span class="flex-1">{{ item.label }}</span>
            <span
              v-if="item.key === 'messages' && unreadMessagesCount"
              class="bg-black text-white text-[10px] font-black px-1.5 py-0.5 leading-none"
            >{{ unreadMessagesCount }}</span>
            <span
              v-if="item.key === 'onboarding'"
              class="bg-neo-secondary border-2 border-black text-[10px] font-black px-1.5 py-0.5 leading-none"
            >92%</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Contributor card -->
    <div class="border-t-4 border-black p-3 bg-white">
      <div class="neo-card p-3 bg-neo-cream">
        <div class="flex items-center gap-2.5 mb-2">
          <div class="w-10 h-10 border-[3px] border-black bg-neo-secondary flex items-center justify-center font-black text-sm shrink-0">
            {{ currentUser.initials }}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-black uppercase truncate">{{ currentUser.name }}</div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 border border-black" />
              <span class="text-[10px] font-bold uppercase tracking-wide text-black/70">Active Contributor</span>
            </div>
          </div>
        </div>
        <ProgressBar :value="currentUser.completionPercent" label="Profile Complete" color="bg-neo-secondary" />
        <button
          class="text-[10px] font-black uppercase tracking-widest mt-2.5 flex items-center gap-1 hover:underline"
          @click="navigateTo('profile')"
        >
          View Profile <ChevronRight :size="12" :stroke-width="3" />
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { NAV_SECTIONS } from '@/lib/nav'
import { appState, navigateTo } from '@/lib/state'
import { currentUser, messages } from '@/lib/dummyData'
import { getIcon } from '@/lib/icons'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const unreadMessagesCount = messages.filter(m => m.unread).length
</script>
