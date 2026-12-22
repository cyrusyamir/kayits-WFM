<template>
  <header class="sticky top-0 z-30 shrink-0 bg-neo-cream">
    <div class="h-[72px] border-b-4 border-black px-4 sm:px-7 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3 min-w-0">
        <button
          class="lg:hidden border-[3px] border-black bg-white p-2 shadow-neo-sm"
          @click="appState.mobileSidebarOpen = !appState.mobileSidebarOpen"
          aria-label="Toggle menu"
        >
          <Menu v-if="!appState.mobileSidebarOpen" :size="20" :stroke-width="3" />
          <X v-else :size="20" :stroke-width="3" />
        </button>
        <div class="min-w-0">
          <div class="text-[10px] font-black uppercase tracking-widest text-black/50">PORTAL / {{ pageMeta.badge }}</div>
          <h1 class="text-lg sm:text-2xl font-black uppercase tracking-tight truncate leading-tight">{{ pageMeta.title }}</h1>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <!-- Search -->
        <div class="hidden md:flex items-center border-[3px] border-black bg-white px-3 py-2 w-56 lg:w-72 focus-within:shadow-neo-sm transition-all">
          <Search :size="16" :stroke-width="3" class="mr-2 shrink-0" />
          <input
            v-model="appState.searchQuery"
            type="text"
            placeholder="Search opportunities..."
            class="bg-transparent outline-none text-xs font-bold w-full"
          />
        </div>

        <!-- Notifications -->
        <div class="relative">
          <button
            class="relative border-[3px] border-black bg-white p-2.5 shadow-neo-sm hover:bg-neo-secondary transition-colors"
            @click="appState.notificationsOpen = !appState.notificationsOpen"
            aria-label="Notifications"
          >
            <Bell :size="18" :stroke-width="2.5" />
            <span v-if="unreadCount" class="absolute -top-2 -right-2 bg-neo-accent border-2 border-black text-[10px] font-black w-5 h-5 flex items-center justify-center">
              {{ unreadCount }}
            </span>
          </button>

          <div
            v-if="appState.notificationsOpen"
            class="absolute right-0 mt-3 w-80 sm:w-96 border-4 border-black bg-neo-cream shadow-neo-md z-40 animate-neo-pop"
          >
            <div class="border-b-4 border-black bg-neo-secondary px-4 py-2.5 flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-widest">Notifications</span>
              <button class="text-[10px] font-black uppercase underline" @click="appState.notificationsOpen = false">Close</button>
            </div>
            <div class="max-h-80 overflow-y-auto">
              <button
                v-for="n in notifications"
                :key="n.id"
                class="w-full text-left px-4 py-3 border-b-2 border-black/15 flex items-start gap-3 hover:bg-neo-secondary/30 transition-colors"
                :class="n.unread ? 'bg-white' : ''"
                @click="n.page && navigateTo(n.page)"
              >
                <div class="w-3 h-3 border-2 border-black shrink-0 mt-1" :class="n.color" />
                <div class="flex-1 min-w-0">
                  <div class="text-xs font-black uppercase leading-snug">{{ n.title }}</div>
                  <div class="text-[10px] font-bold text-black/60 mt-1">{{ n.time }}</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- User chip -->
        <button
          class="flex items-center gap-2.5 border-[3px] border-black bg-white px-2.5 py-1.5 shadow-neo-sm hover:bg-neo-secondary transition-colors"
          @click="navigateTo('profile')"
        >
          <div class="w-8 h-8 border-2 border-black bg-neo-secondary flex items-center justify-center font-black text-xs">
            {{ currentUser.initials }}
          </div>
          <div class="hidden sm:block text-left">
            <div class="text-[11px] font-black uppercase leading-none">{{ currentUser.firstName }}</div>
            <div class="text-[9px] font-bold uppercase text-black/60 mt-1">Freelancer</div>
          </div>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Menu, X, Search, Bell } from '@lucide/vue'
import { appState, navigateTo, type PageKey } from '@/lib/state'
import { PAGE_TITLES } from '@/lib/nav'
import { currentUser, notifications } from '@/lib/dummyData'

const pageMeta = computed(() => PAGE_TITLES[appState.currentPage as PageKey])
const unreadCount = notifications.filter(n => n.unread).length
</script>
