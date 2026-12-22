import { reactive } from 'vue'

export type PageKey =
  | 'dashboard'
  | 'opportunities'
  | 'applications'
  | 'projects'
  | 'onboarding'
  | 'timesheets'
  | 'earnings'
  | 'assessments'
  | 'messages'
  | 'profile'
  | 'support'

interface AppState {
  currentPage: PageKey
  mobileSidebarOpen: boolean
  searchQuery: string
  notificationsOpen: boolean
  toast: { message: string; type: 'success' | 'info' } | null
}

export const appState = reactive<AppState>({
  currentPage: 'dashboard',
  mobileSidebarOpen: false,
  searchQuery: '',
  notificationsOpen: false,
  toast: null,
})

let toastTimer: ReturnType<typeof setTimeout> | null = null

export function navigateTo(page: PageKey) {
  appState.currentPage = page
  appState.mobileSidebarOpen = false
  appState.notificationsOpen = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function showToast(message: string, type: 'success' | 'info' = 'success') {
  appState.toast = { message, type }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    appState.toast = null
  }, 3200)
}
