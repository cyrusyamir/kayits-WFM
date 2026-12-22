<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
    <!-- Inbox list -->
    <section class="neo-card p-0 overflow-hidden">
      <div class="border-b-4 border-black bg-neo-secondary px-4 py-3.5 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <MessageSquare :size="18" :stroke-width="3" />
          <h3 class="text-sm font-black uppercase tracking-wide">Inbox</h3>
        </div>
        <span class="neo-badge bg-white text-[10px]">{{ messages.length }}</span>
      </div>
      <div>
        <button
          v-for="m in messages"
          :key="m.id"
          class="w-full text-left border-b-2 border-black/15 p-4 flex items-start gap-3 transition-colors hover:bg-neo-secondary/30"
          :class="selectedId === m.id ? 'bg-neo-accent' : m.unread ? 'bg-white' : 'bg-neo-cream'"
          @click="selectMessage(m)"
        >
          <div class="w-9 h-9 border-[3px] border-black flex items-center justify-center font-black text-xs shrink-0" :class="m.color">
            {{ m.from.split(' ').map(w => w[0]).join('') }}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-black uppercase truncate">{{ m.from }}</span>
              <span v-if="m.unread" class="w-2.5 h-2.5 bg-black border border-black shrink-0" />
            </div>
            <div class="text-[10px] font-bold uppercase text-black/60">{{ m.role }} · {{ m.date }}</div>
            <div class="text-[11px] font-bold truncate mt-1">{{ m.subject }}</div>
          </div>
        </button>
      </div>
    </section>

    <!-- Message detail -->
    <section class="lg:col-span-2 neo-card p-0 overflow-hidden">
      <template v-if="active">
        <div class="border-b-4 border-black bg-neo-secondary px-5 py-4">
          <div class="text-[10px] font-black uppercase tracking-widest text-black/60">{{ active.role }} · {{ active.date }}</div>
          <h3 class="text-xl font-black uppercase tracking-tight mt-1">{{ active.subject }}</h3>
          <div class="text-xs font-bold mt-1">From: {{ active.from }}</div>
        </div>
        <div class="p-6 min-h-[240px]">
          <p class="text-sm font-bold leading-relaxed">{{ active.preview }}</p>
          <p class="text-sm font-bold leading-relaxed mt-4">Regards,<br />{{ active.from }} · KAYITS &amp; Co. Workforce Team</p>
        </div>
        <div class="border-t-4 border-black p-4 bg-white">
          <textarea v-model="reply" rows="3" class="neo-input text-xs" placeholder="Write a reply..." />
          <div class="flex justify-end mt-3">
            <button class="neo-btn !text-[10px]" @click="sendReply">
              <Send :size="14" :stroke-width="3" /> Send Reply
            </button>
          </div>
        </div>
      </template>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { MessageSquare, Send } from '@lucide/vue'
import { showToast } from '@/lib/state'
import { messages, type Message } from '@/lib/dummyData'

const selectedId = ref(messages[0].id)
const reply = ref('')
const active = computed(() => messages.find(m => m.id === selectedId.value) ?? messages[0])

function selectMessage(m: Message) {
  selectedId.value = m.id
  m.unread = false
  reply.value = ''
}

function sendReply() {
  if (!reply.value.trim()) return
  reply.value = ''
  showToast('Reply sent (frontend demo)')
}
</script>
