import type { PageKey } from './state'

export interface NavItem {
  key: PageKey
  label: string
  icon: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'WORKSPACE',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
      { key: 'opportunities', label: 'Find Work', icon: 'Briefcase' },
      { key: 'applications', label: 'My Applications', icon: 'FileText' },
      { key: 'projects', label: 'My Projects', icon: 'FolderKanban' },
    ],
  },
  {
    title: 'MY WORK',
    items: [
      { key: 'timesheets', label: 'Timesheets', icon: 'Clock' },
      { key: 'earnings', label: 'Earnings', icon: 'Wallet' },
      { key: 'assessments', label: 'Assessments', icon: 'ClipboardCheck' },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      { key: 'onboarding', label: 'Onboarding', icon: 'Sparkles' },
      { key: 'messages', label: 'Messages', icon: 'MessageSquare' },
      { key: 'profile', label: 'My Profile', icon: 'User' },
      { key: 'support', label: 'Help & Support', icon: 'LifeBuoy' },
    ],
  },
]

export const PAGE_TITLES: Record<PageKey, { title: string; subtitle: string; badge: string }> = {
  dashboard: { title: 'Freelancer Dashboard', subtitle: 'Your onboarding, active work, and earnings at a glance', badge: 'OVERVIEW' },
  opportunities: { title: 'Find Work', subtitle: 'Browse open opportunities and apply with your verified profile', badge: 'OPEN ROLES' },
  applications: { title: 'My Applications', subtitle: 'Track every application from submission to decision', badge: 'TRACKING' },
  projects: { title: 'My Projects', subtitle: 'Assigned projects, tasks, instructions, and submissions', badge: 'ACTIVE WORK' },
  onboarding: { title: 'Onboarding', subtitle: 'Complete your profile, documents, and qualification steps', badge: 'GET STARTED' },
  timesheets: { title: 'Timesheets', subtitle: 'Log hours and units, and track approval status', badge: 'WORK LOG' },
  earnings: { title: 'Earnings', subtitle: 'Approved payable amounts and payment history', badge: 'PAYMENTS' },
  assessments: { title: 'Assessments', subtitle: 'Language, transcription, and project-specific qualifications', badge: 'QUALIFICATION' },
  messages: { title: 'Messages', subtitle: 'Updates from KAYITS coordinators and project teams', badge: 'INBOX' },
  profile: { title: 'My Profile', subtitle: 'Personal details, skills, languages, and verification documents', badge: 'CONTRIBUTOR' },
  support: { title: 'Help & Support', subtitle: 'Open a ticket or check the status of existing requests', badge: 'ASSISTANCE' },
}
