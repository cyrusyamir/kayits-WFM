<template>
  <div class="min-h-screen bg-neo-cream text-black flex">
    <!-- Desktop left-hand sidebar -->
    <div class="hidden lg:flex sticky top-0 h-screen">
      <Sidebar />
    </div>

    <!-- Mobile sidebar overlay -->
    <div v-if="appState.mobileSidebarOpen" class="fixed inset-0 z-40 lg:hidden flex">
      <div class="absolute inset-0 bg-black/60" @click="appState.mobileSidebarOpen = false" />
      <div class="relative z-50 h-full overflow-y-auto">
        <Sidebar />
      </div>
    </div>

    <!-- Main content area -->
    <div class="flex-1 min-w-0 flex flex-col">
      <Topbar />
      <main class="flex-1 px-4 sm:px-7 py-7 bg-grid-lines">
        <div class="max-w-[1440px] mx-auto animate-neo-pop" :key="appState.currentPage">
          <component :is="activePage" />
        </div>
      </main>
    </div>

    <!-- Toast -->
    <Teleport to="body">
      <div
        v-if="appState.toast"
        class="fixed bottom-6 right-6 z-[60] neo-card-lg bg-neo-secondary px-5 py-3.5 flex items-center gap-3 animate-neo-pop max-w-sm"
      >
        <CheckCircle2 :size="20" :stroke-width="3" class="shrink-0" />
        <span class="text-xs font-black uppercase tracking-wide">{{ appState.toast.message }}</span>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CheckCircle2 } from '@lucide/vue'
import { appState } from '@/lib/state'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import OpportunitiesPage from '@/pages/OpportunitiesPage.vue'
import ApplicationsPage from '@/pages/ApplicationsPage.vue'
import ProjectsPage from '@/pages/ProjectsPage.vue'
import OnboardingPage from '@/pages/OnboardingPage.vue'
import TimesheetsPage from '@/pages/TimesheetsPage.vue'
import EarningsPage from '@/pages/EarningsPage.vue'
import AssessmentsPage from '@/pages/AssessmentsPage.vue'
import MessagesPage from '@/pages/MessagesPage.vue'
import ProfilePage from '@/pages/ProfilePage.vue'
import SupportPage from '@/pages/SupportPage.vue'

const pageMap: Record<string, any> = {
  dashboard: DashboardPage,
  opportunities: OpportunitiesPage,
  applications: ApplicationsPage,
  projects: ProjectsPage,
  onboarding: OnboardingPage,
  timesheets: TimesheetsPage,
  earnings: EarningsPage,
  assessments: AssessmentsPage,
  messages: MessagesPage,
  profile: ProfilePage,
  support: SupportPage,
}

const activePage = computed(() => pageMap[appState.currentPage] ?? DashboardPage)
</script>
