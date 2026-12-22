<template>
  <div class="space-y-7 pb-10">
    <!-- Welcome banner -->
    <section class="neo-card-lg bg-neo-accent p-0 overflow-hidden relative">
      <div class="absolute inset-0 bg-halftone opacity-30 pointer-events-none" />
      <div class="relative p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <span class="neo-sticker bg-neo-secondary">ACTIVE CONTRIBUTOR · {{ currentUser.contributorId }}</span>
          <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[0.95] mt-4">
            Hey, {{ currentUser.firstName }}<span class="text-neo-secondary">!</span>
          </h2>
          <p class="text-sm sm:text-base font-bold mt-3 max-w-xl">
            You have <strong>2 active projects</strong>, <strong>1 timesheet pending</strong>, and <strong>3 applications</strong> in progress. Keep up the 98.6% quality score.
          </p>
        </div>
        <div class="flex flex-wrap gap-3 shrink-0">
          <button class="neo-btn neo-btn-black" @click="navigateTo('opportunities')">
            <Briefcase :size="16" :stroke-width="3" /> Find Work
          </button>
          <button class="neo-btn neo-btn-white" @click="navigateTo('projects')">
            <FolderKanban :size="16" :stroke-width="3" /> My Projects
          </button>
        </div>
      </div>
    </section>

    <!-- KPI stat cards -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      <div
        v-for="stat in dashboardStats"
        :key="stat.label"
        class="neo-card p-5 transition-transform hover:-translate-y-1"
        :class="stat.color"
      >
        <div class="flex items-start justify-between gap-3">
          <span class="text-[10px] font-black uppercase tracking-widest">{{ stat.label }}</span>
          <div class="border-[3px] border-black bg-white p-1.5">
            <component :is="getIcon(stat.icon)" :size="16" :stroke-width="3" />
          </div>
        </div>
        <div class="text-4xl font-black tracking-tight mt-3 leading-none">{{ stat.value }}</div>
        <div class="text-[11px] font-bold uppercase tracking-wide mt-2 opacity-80">{{ stat.sub }}</div>
      </div>
    </section>

    <!-- Main two-column dashboard grid -->
    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <!-- Left column: 2/3 -->
      <div class="xl:col-span-2 space-y-6">
        <!-- Onboarding Progress -->
        <section class="neo-card p-6">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b-4 border-black pb-4 mb-5">
            <div class="flex items-center gap-3">
              <div class="border-[3px] border-black bg-neo-secondary p-2">
                <Sparkles :size="18" :stroke-width="3" />
              </div>
              <div>
                <h3 class="text-lg font-black uppercase tracking-tight leading-none">Onboarding Progress</h3>
                <p class="text-[11px] font-bold uppercase text-black/60 mt-1">Complete all steps to stay eligible for assignments</p>
              </div>
            </div>
            <span class="neo-badge bg-[#A7F3D0]">4 OF 6 COMPLETE</span>
          </div>

          <ProgressBar :value="currentUser.completionPercent" color="bg-neo-accent" class="mb-5" />

          <div class="grid sm:grid-cols-2 gap-3">
            <button
              v-for="(step, idx) in onboardingSteps"
              :key="step.label"
              class="flex items-start gap-3 border-[3px] border-black p-3 text-left transition-all duration-100 hover:-translate-y-0.5"
              :class="step.status === 'current' ? 'bg-neo-secondary shadow-neo-sm' : 'bg-white hover:bg-neo-cream'"
              @click="step.page && navigateTo(step.page as PageKey)"
            >
              <div
                class="w-7 h-7 border-[3px] border-black flex items-center justify-center font-black text-xs shrink-0 mt-0.5"
                :class="step.status === 'done' ? 'bg-[#A7F3D0]' : step.status === 'current' ? 'bg-neo-accent' : 'bg-white'"
              >
                <Check v-if="step.status === 'done'" :size="15" :stroke-width="3.5" />
                <span v-else>{{ idx + 1 }}</span>
              </div>
              <div class="min-w-0 flex-1">
                <div class="text-xs font-black uppercase leading-tight">{{ step.label }}</div>
                <div class="text-[10px] font-bold text-black/60 mt-1 leading-snug">{{ step.description }}</div>
              </div>
            </button>
          </div>
        </section>

        <!-- Active Assignments -->
        <section class="neo-card p-6">
          <div class="flex items-center justify-between gap-3 border-b-4 border-black pb-4 mb-5">
            <div class="flex items-center gap-3">
              <div class="border-[3px] border-black bg-neo-muted p-2">
                <FolderKanban :size="18" :stroke-width="3" />
              </div>
              <div>
                <h3 class="text-lg font-black uppercase tracking-tight leading-none">Active Assignments</h3>
                <p class="text-[11px] font-bold uppercase text-black/60 mt-1">Your allocated projects and task progress</p>
              </div>
            </div>
            <button class="text-[11px] font-black uppercase underline flex items-center gap-1" @click="navigateTo('projects')">
              View All <ArrowUpRight :size="14" :stroke-width="3" />
            </button>
          </div>

          <div class="space-y-4">
            <div v-for="a in assignments" :key="a.id" class="border-[3px] border-black bg-white p-4 hover:shadow-neo-sm transition-shadow">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-[10px] font-black uppercase tracking-widest bg-black text-white px-2 py-0.5">{{ a.projectId }}</span>
                    <StatusBadge :status="a.status" />
                    <span v-if="a.deadlineUrgent" class="neo-badge bg-neo-accent">
                      <AlertCircle :size="12" :stroke-width="3" /> Due Soon
                    </span>
                  </div>
                  <h4 class="text-base font-black uppercase tracking-tight mt-2">{{ a.title }}</h4>
                  <p class="text-[11px] font-bold text-black/60 mt-1">{{ a.clientRef }} · {{ a.rate }}</p>
                </div>
                <div class="text-right">
                  <div class="text-[10px] font-black uppercase text-black/50">Deadline</div>
                  <div class="text-sm font-black uppercase">{{ a.dueDate }}</div>
                </div>
              </div>
              <ProgressBar :value="a.progress" :label="`${a.completedUnits} of ${a.assignedUnits}`" :color="a.deadlineUrgent ? 'bg-neo-accent' : 'bg-neo-secondary'" class="mt-4" />
              <div class="flex flex-wrap items-center justify-between gap-2 mt-3">
                <span class="text-[10px] font-bold uppercase text-black/60">Manager: {{ a.manager }}</span>
                <button class="neo-btn neo-btn-yellow !text-[10px] !py-1.5 !px-3" @click="navigateTo('projects')">
                  Open Assignment <ChevronRight :size="13" :stroke-width="3" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Recent Activity -->
        <section class="neo-card p-6">
          <div class="flex items-center gap-3 border-b-4 border-black pb-4 mb-4">
            <div class="border-[3px] border-black bg-white p-2">
              <Activity :size="18" :stroke-width="3" />
            </div>
            <h3 class="text-lg font-black uppercase tracking-tight leading-none">Recent Activity</h3>
          </div>
          <div class="space-y-0">
            <div v-for="item in recentActivity" :key="item.id" class="flex items-start gap-3 py-3 border-b-2 border-black/10 last:border-0">
              <span class="w-3 h-3 border-2 border-black shrink-0 mt-1" :class="item.dotColor" />
              <div class="flex-1">
                <p class="text-xs font-bold leading-snug">{{ item.text }}</p>
                <p class="text-[10px] font-black uppercase text-black/50 mt-1">{{ item.time }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Right column: 1/3 -->
      <div class="space-y-6">
        <!-- Profile Snapshot -->
        <section class="neo-card p-5 bg-neo-secondary">
          <div class="text-[10px] font-black uppercase tracking-widest mb-4">CONTRIBUTOR PROFILE</div>
          <div class="flex items-center gap-3">
            <div class="w-16 h-16 border-4 border-black bg-neo-cream flex items-center justify-center text-2xl font-black shadow-neo-sm">
              {{ currentUser.initials }}
            </div>
            <div>
              <div class="text-base font-black uppercase leading-tight">{{ currentUser.name }}</div>
              <div class="text-[10px] font-bold uppercase mt-1">{{ currentUser.contributorId }}</div>
              <div class="neo-badge bg-[#A7F3D0] mt-2">
                <ShieldCheck :size="12" :stroke-width="3" /> Verified
              </div>
            </div>
          </div>
          <div class="border-t-[3px] border-black mt-4 pt-3 space-y-2 text-[11px] font-bold">
            <div class="flex justify-between"><span class="uppercase text-black/60">Country</span><span>{{ currentUser.country }}</span></div>
            <div class="flex justify-between"><span class="uppercase text-black/60">Native Language</span><span>{{ currentUser.nativeLanguage }}</span></div>
            <div class="flex justify-between"><span class="uppercase text-black/60">Availability</span><span>{{ currentUser.availability }}</span></div>
          </div>
          <button class="neo-btn neo-btn-white w-full mt-4 !text-[11px]" @click="navigateTo('profile')">
            <User :size="14" :stroke-width="3" /> View Full Profile
          </button>
        </section>

        <!-- Skills -->
        <section class="neo-card p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-black uppercase tracking-wide">Verified Skills</h3>
            <Award :size="18" :stroke-width="3" />
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="skill in currentUser.skills" :key="skill" class="neo-badge bg-white text-[10px]">{{ skill }}</span>
          </div>
          <button class="text-[10px] font-black uppercase underline mt-4" @click="navigateTo('assessments')">
            See qualifications →
          </button>
        </section>

        <!-- Recommended Opportunities -->
        <section class="neo-card p-5">
          <div class="flex items-center justify-between border-b-4 border-black pb-3 mb-4">
            <h3 class="text-sm font-black uppercase tracking-wide">Recommended For You</h3>
            <span class="neo-badge bg-neo-accent">MATCH</span>
          </div>
          <div class="space-y-3">
            <div v-for="op in opportunities.slice(0, 3)" :key="op.id" class="border-[3px] border-black bg-white p-3">
              <div class="text-[10px] font-black uppercase tracking-widest text-black/50">{{ op.category }}</div>
              <div class="text-xs font-black uppercase leading-snug mt-1">{{ op.title }}</div>
              <div class="text-[11px] font-bold mt-2">{{ op.compensation }}</div>
              <button class="text-[10px] font-black uppercase underline mt-2 flex items-center gap-1" @click="navigateTo('opportunities')">
                View & Apply <ArrowUpRight :size="12" :stroke-width="3" />
              </button>
            </div>
          </div>
          <button class="neo-btn neo-btn-yellow w-full mt-4 !text-[10px]" @click="navigateTo('opportunities')">
            Browse All Opportunities
          </button>
        </section>

        <!-- Quick Links -->
        <section class="neo-card p-5 bg-black text-neo-cream">
          <div class="text-[10px] font-black uppercase tracking-widest mb-3 text-neo-secondary">QUICK ACTIONS</div>
          <div class="grid grid-cols-2 gap-2.5">
            <button class="border-[3px] border-neo-cream bg-neo-cream text-black font-black uppercase text-[10px] py-2.5 flex items-center justify-center gap-1.5 hover:bg-neo-secondary transition-colors" @click="navigateTo('timesheets')">
              <Clock :size="14" :stroke-width="3" /> Log Time
            </button>
            <button class="border-[3px] border-neo-cream text-neo-cream font-black uppercase text-[10px] py-2.5 flex items-center justify-center gap-1.5 hover:bg-neo-accent hover:text-black transition-colors" @click="navigateTo('earnings')">
              <Wallet :size="14" :stroke-width="3" /> Earnings
            </button>
            <button class="border-[3px] border-neo-cream text-neo-cream font-black uppercase text-[10px] py-2.5 flex items-center justify-center gap-1.5 hover:bg-neo-muted hover:text-black transition-colors" @click="navigateTo('assessments')">
              <ClipboardCheck :size="14" :stroke-width="3" /> Tests
            </button>
            <button class="border-[3px] border-neo-cream text-neo-cream font-black uppercase text-[10px] py-2.5 flex items-center justify-center gap-1.5 hover:bg-white hover:text-black transition-colors" @click="navigateTo('support')">
              <LifeBuoy :size="14" :stroke-width="3" /> Support
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Briefcase, FolderKanban, Sparkles, Check, AlertCircle, ArrowUpRight,
  ChevronRight, Activity, ShieldCheck, User, Award, Clock, Wallet, ClipboardCheck, LifeBuoy,
} from '@lucide/vue'
import { navigateTo, type PageKey } from '@/lib/state'
import { getIcon } from '@/lib/icons'
import {
  currentUser, dashboardStats, onboardingSteps, assignments,
  opportunities, recentActivity,
} from '@/lib/dummyData'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
</script>
