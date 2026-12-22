// Frontend-only dummy data for the KAYITS Workforce prototype.
// No API calls, no persistence — all data is illustrative.

import type { PageKey } from './state'

export interface UserProfile {
  name: string
  firstName: string
  initials: string
  email: string
  phone: string
  country: string
  city: string
  timezone: string
  memberSince: string
  contributorId: string
  onboardingStatus: string
  verificationLevel: string
  availability: string
  preferredWorkType: string
  nativeLanguage: string
  spokenLanguages: string[]
  skills: string[]
  completionPercent: number
  bio: string
  avatarColor: string
}

export const currentUser: UserProfile = {
  name: 'Elena Papadopoulos',
  firstName: 'Elena',
  initials: 'EP',
  email: 'elena.papadopoulos@example.com',
  phone: '+30 694 512 8840',
  country: 'Greece',
  city: 'Athens',
  timezone: 'Europe/Athens (UTC+2)',
  memberSince: '12 Nov 2026',
  contributorId: 'KYT-2026-0842',
  onboardingStatus: 'Active',
  verificationLevel: 'Identity + Language Verified',
  availability: '30–40 hrs / week',
  preferredWorkType: 'Remote / Project-based',
  nativeLanguage: 'Greek',
  spokenLanguages: ['Greek (Native)', 'English (C1)', 'German (B1)'],
  skills: ['Audio Transcription', 'Audio Annotation', 'Speaker Diarization', 'QA Review', 'Data Validation', 'Verbatim Formatting'],
  completionPercent: 92,
  bio: 'Native Greek linguist with 4 years of experience in colloquial speech transcription, speaker segmentation, and annotation guideline compliance. Comfortable with DataPlus and high-accuracy QA workflows.',
  avatarColor: 'bg-neo-secondary',
}

export interface DashboardStat {
  label: string
  value: string
  sub: string
  color: string
  icon: string
}

export const dashboardStats: DashboardStat[] = [
  { label: 'Active Projects', value: '2', sub: '1 due this week', color: 'bg-neo-accent', icon: 'FolderKanban' },
  { label: 'Pending Applications', value: '3', sub: '1 under review', color: 'bg-neo-secondary', icon: 'FileText' },
  { label: 'Approved Earnings', value: '$1,240', sub: '+$280 this month', color: 'bg-neo-muted', icon: 'Wallet' },
  { label: 'Quality Score', value: '98.6%', sub: 'Top 12% of contributors', color: 'bg-neo-white', icon: 'TrendingUp' },
]

export interface OnboardingStep {
  label: string
  description: string
  status: 'done' | 'current' | 'pending'
  page?: string
}

export const onboardingSteps: OnboardingStep[] = [
  { label: 'Account Registration', description: 'Email verified · KYT-2026-0842', status: 'done', page: 'profile' },
  { label: 'Basic Profile', description: 'Name, contact, location, availability', status: 'done', page: 'profile' },
  { label: 'Skills & Languages', description: '6 skills · 3 languages added', status: 'done', page: 'profile' },
  { label: 'Document Submission', description: 'ID proof approved · PAN pending', status: 'current', page: 'onboarding' },
  { label: 'Assessment & Qualification', description: 'Greek TRX test passed (98%)', status: 'done', page: 'assessments' },
  { label: 'Admin Verification', description: 'Active contributor since 18 Nov 2026', status: 'done', page: 'profile' },
]

export interface Opportunity {
  id: string
  title: string
  category: string
  summary: string
  compensation: string
  compensationType: string
  duration: string
  location: string
  deadline: string
  requiredSkills: string[]
  requiredLanguages: string[]
  positions: number
  status: 'Open' | 'Closing Soon' | 'Evaluated'
  eligibility: string
}

export const opportunities: Opportunity[] = [
  {
    id: 'OPP-1042',
    title: 'Greek TRX — Native Greek Audio Annotator & Transcriber',
    category: 'Audio Services',
    summary: '500-hour colloquial Greek video audio annotation project on the DataPlus platform. Segment, transcribe verbatim, label speakers, and apply special tags to a ≥98% accuracy standard.',
    compensation: '$50 USD / valid hour',
    compensationType: 'Per valid hour',
    duration: '3 months',
    location: 'Remote · Native Greek speakers',
    deadline: '15 Jan 2027',
    requiredSkills: ['Audio Transcription', 'Audio Annotation', 'Speaker Diarization'],
    requiredLanguages: ['Greek (Native)'],
    positions: 25,
    status: 'Closing Soon',
    eligibility: 'Greek TRX Assessment required',
  },
  {
    id: 'OPP-1051',
    title: 'English ASR Transcription & Self-Inspection',
    category: 'AI Data Services',
    summary: 'Transcribe short-form conversational English audio clips with strict punctuation and timestamp alignment guidelines.',
    compensation: '$28 USD / audio hour',
    compensationType: 'Per unit',
    duration: '6 weeks',
    location: 'Remote · Worldwide',
    deadline: '28 Jan 2027',
    requiredSkills: ['Audio Transcription', 'QA Review'],
    requiredLanguages: ['English (C1+)'],
    positions: 40,
    status: 'Open',
    eligibility: 'Open to Active contributors',
  },
  {
    id: 'OPP-1058',
    title: 'Greek–English Translation Evaluation',
    category: 'Language Services',
    summary: 'Evaluate machine-translated Greek to English pairs for fluency, accuracy, and register consistency.',
    compensation: '$22 USD / hour',
    compensationType: 'Hourly',
    duration: '2 months',
    location: 'Remote · Greece & EU',
    deadline: '05 Feb 2027',
    requiredSkills: ['Translation Evaluation', 'Language QA'],
    requiredLanguages: ['Greek (Native)', 'English (C1+)'],
    positions: 12,
    status: 'Open',
    eligibility: 'Language Evaluation test required',
  },
  {
    id: 'OPP-1063',
    title: 'Multilingual Image & Product Matching',
    category: 'Video & Image',
    summary: 'Match product names to images across Greek and English catalogs and flag mismatched or ambiguous pairs.',
    compensation: '$0.12 USD / item',
    compensationType: 'Per task',
    duration: '4 weeks',
    location: 'Remote · Worldwide',
    deadline: '12 Feb 2027',
    requiredSkills: ['Product Matching', 'Data Validation'],
    requiredLanguages: ['Greek', 'English'],
    positions: 30,
    status: 'Open',
    eligibility: 'Open to Active contributors',
  },
  {
    id: 'OPP-1019',
    title: 'Hindi Conversational Audio Collection',
    category: 'Data Collection',
    summary: 'Record and validate natural conversational Hindi audio pairs using the KAYITS collection app.',
    compensation: '$35 USD / validated hour',
    compensationType: 'Per unit',
    duration: '2 months',
    location: 'Remote · India',
    deadline: '20 Dec 2026',
    requiredSkills: ['Audio Recording', 'Data Collection'],
    requiredLanguages: ['Hindi (Native)'],
    positions: 20,
    status: 'Evaluated',
    eligibility: 'India-based contributors',
  },
]

export interface Application {
  id: string
  opportunityId: string
  title: string
  appliedOn: string
  status: 'Under Review' | 'Shortlisted' | 'Approved' | 'Assessment Pending' | 'Rejected'
  reference: string
  note: string
}

export const applications: Application[] = [
  { id: 'APP-2018', opportunityId: 'OPP-1042', title: 'Greek TRX — Native Greek Audio Annotator', appliedOn: '18 Nov 2026', status: 'Approved', reference: 'APP-2026-2018', note: 'Approved and assigned to Project PRJ-308.' },
  { id: 'APP-2045', opportunityId: 'OPP-1051', title: 'English ASR Transcription & Self-Inspection', appliedOn: '05 Dec 2026', status: 'Shortlisted', reference: 'APP-2026-2045', note: 'Shortlisted — awaiting final allocation.' },
  { id: 'APP-2052', opportunityId: 'OPP-1058', title: 'Greek–English Translation Evaluation', appliedOn: '11 Dec 2026', status: 'Assessment Pending', reference: 'APP-2026-2052', note: 'Complete the Translation Evaluation test to proceed.' },
  { id: 'APP-1994', opportunityId: 'OPP-1006', title: 'German Speech Data Validation', appliedOn: '02 Oct 2026', status: 'Rejected', reference: 'APP-2026-1994', note: 'Language proficiency requirement not met for this project.' },
]

export interface Assignment {
  id: string
  projectId: string
  title: string
  clientRef: string
  status: 'In Progress' | 'Under Review' | 'Submitted' | 'Revision Required'
  rate: string
  assignedUnits: string
  completedUnits: string
  progress: number
  dueDate: string
  deadlineUrgent?: boolean
  manager: string
  instructions: string[]
  tasks: { id: string; name: string; status: 'Done' | 'In Progress' | 'Pending'; units: string }[]
}

export const assignments: Assignment[] = [
  {
    id: 'ASN-8801',
    projectId: 'PRJ-308',
    title: 'Greek TRX — Batch A (DataPlus)',
    clientRef: 'DataPlus · 500 hrs colloquial Greek',
    status: 'In Progress',
    rate: '$50 / valid hour',
    assignedUnits: '40 valid hours',
    completedUnits: '26.5 valid hours',
    progress: 66,
    dueDate: '29 Dec 2026',
    deadlineUrgent: true,
    manager: 'Maria Georgiou (Project Manager)',
    instructions: [
      'Segment valid speech into 5–6 second sentences (max 8 seconds) at the lowest waveform point.',
      'Transcribe verbatim with exact Greek spelling; use only the 6 permitted punctuation marks.',
      'Assign speaker IDs (O1, O2) and gender; never combine speakers in one segment.',
      'Apply special tags: [N], [HM], [OVERLAP], [IVS], [OIVS], [PIL].',
      'Self-inspect to maintain ≥98% Word Accuracy Rate before submitting batch files.',
    ],
    tasks: [
      { id: 'T-1', name: 'Batch A01 · 10 hours', status: 'Done', units: '10 hrs approved' },
      { id: 'T-2', name: 'Batch A02 · 10 hours', status: 'Done', units: '10 hrs approved' },
      { id: 'T-3', name: 'Batch A03 · 10 hours', status: 'In Progress', units: '6.5 / 10 hrs' },
      { id: 'T-4', name: 'Batch A04 · 10 hours', status: 'Pending', units: '10 hrs' },
    ],
  },
  {
    id: 'ASN-8824',
    projectId: 'PRJ-315',
    title: 'Greek Punctuation & Diacritics QA Review',
    clientRef: 'Internal QA Queue',
    status: 'Under Review',
    rate: '$32 / reviewed hour',
    assignedUnits: '12 reviewed hours',
    completedUnits: '12 reviewed hours',
    progress: 100,
    dueDate: '24 Dec 2026',
    manager: 'Nikos Alexiou (QA Lead)',
    instructions: [
      'Review flagged transcription batches for punctuation and diacritic accuracy.',
      'Log each correction with the guideline rule reference in the review sheet.',
      'Escalate ambiguous colloquialisms to the QA lead before approving.',
    ],
    tasks: [
      { id: 'T-1', name: 'QA Queue · Round 1', status: 'Done', units: '6 hrs submitted' },
      { id: 'T-2', name: 'QA Queue · Round 2', status: 'Done', units: '6 hrs submitted' },
    ],
  },
]

export interface TimesheetEntry {
  id: string
  date: string
  project: string
  type: 'Hours' | 'Units'
  quantity: string
  status: 'Approved' | 'Pending' | 'Revision Required'
  note: string
}

export const timesheets: TimesheetEntry[] = [
  { id: 'TS-4092', date: '21 Dec 2026', project: 'Greek TRX — Batch A', type: 'Hours', quantity: '5.5 hrs', status: 'Pending', note: 'Batch A03 segmentation + verbatim transcription' },
  { id: 'TS-4087', date: '20 Dec 2026', project: 'Greek TRX — Batch A', type: 'Hours', quantity: '6.0 hrs', status: 'Approved', note: 'Batch A02 completion + self-inspection' },
  { id: 'TS-4081', date: '19 Dec 2026', project: 'Greek Punctuation QA', type: 'Hours', quantity: '4.0 hrs', status: 'Approved', note: 'QA Queue · Round 2' },
  { id: 'TS-4075', date: '17 Dec 2026', project: 'Greek TRX — Batch A', type: 'Hours', quantity: '7.5 hrs', status: 'Approved', note: 'Batch A02 transcription' },
  { id: 'TS-4068', date: '14 Dec 2026', project: 'Greek Punctuation QA', type: 'Hours', quantity: '5.0 hrs', status: 'Revision Required', note: 'Add guideline references to correction log' },
]

export interface PaymentRecord {
  id: string
  date: string
  project: string
  basis: string
  amount: string
  status: 'Paid' | 'Approved for Payment' | 'Pending Approval'
  reference?: string
}

export const payments: PaymentRecord[] = [
  { id: 'PAY-1182', date: '15 Dec 2026', project: 'Greek TRX — Batch A', basis: '20.0 approved hrs × $50', amount: '$1,000.00', status: 'Paid', reference: 'WIRE-2026-90412' },
  { id: 'PAY-1196', date: '22 Dec 2026', project: 'Greek Punctuation QA', basis: '7.5 approved hrs × $32', amount: '$240.00', status: 'Approved for Payment' },
  { id: 'PAY-1201', date: '22 Dec 2026', project: 'Greek TRX — Batch A', basis: '6.5 hrs pending QA', amount: '$325.00', status: 'Pending Approval' },
]

export interface Assessment {
  id: string
  title: string
  category: string
  status: 'Passed' | 'Not Started' | 'In Progress' | 'Retake Available'
  score: string
  date: string
  validUntil: string
  description: string
}

export const assessments: Assessment[] = [
  { id: 'ASM-301', title: 'Greek Listening & Verbatim Transcription', category: 'Language / Audio', status: 'Passed', score: '98%', date: '15 Nov 2026', validUntil: '15 Nov 2027', description: 'Required qualification for Greek TRX projects. Pass threshold: 95%.' },
  { id: 'ASM-304', title: 'Annotation Guidelines & Tagging Exercise', category: 'Annotation', status: 'Passed', score: '96%', date: '16 Nov 2026', validUntil: '16 Nov 2027', description: 'Speaker IDs, special tags, and invalid segment handling.' },
  { id: 'ASM-310', title: 'Greek–English Translation Evaluation', category: 'Language Services', status: 'Not Started', score: '—', date: '—', validUntil: '—', description: 'Required for OPP-1058. Estimated 45 minutes, manually reviewed.' },
  { id: 'ASM-315', title: 'DataPlus Platform Practical Test', category: 'Technical', status: 'Not Started', score: '—', date: '—', validUntil: '—', description: 'Waveform boundary placement and self-inspection workflow.' },
]

export interface Message {
  id: string
  from: string
  role: string
  subject: string
  preview: string
  date: string
  unread: boolean
  color: string
}

export const messages: Message[] = [
  { id: 'MSG-1', from: 'Maria Georgiou', role: 'Project Manager', subject: 'Batch A03 deadline reminder', preview: 'Hi Elena, please make sure Batch A03 is uploaded before 29 Dec so QA can complete review before the holiday break.', date: '22 Dec · 09:15', unread: true, color: 'bg-neo-accent' },
  { id: 'MSG-2', from: 'Finance Team', role: 'Finance Manager', subject: 'Payment PAY-1182 processed', preview: 'Your payment of $1,000.00 for 20 approved hours has been transferred. Reference: WIRE-2026-90412.', date: '15 Dec · 16:40', unread: false, color: 'bg-neo-secondary' },
  { id: 'MSG-3', from: 'Nikos Alexiou', role: 'QA Lead', subject: 'Timesheet TS-4068 needs revision', preview: 'Please add the guideline rule reference to each correction entry in the QA review sheet and resubmit.', date: '14 Dec · 11:20', unread: false, color: 'bg-neo-muted' },
  { id: 'MSG-4', from: 'Onboarding Team', role: 'Support Agent', subject: 'PAN document still pending', preview: 'Your identity proof is approved. Please upload your PAN / tax document to complete the payment setup checklist.', date: '10 Dec · 14:05', unread: false, color: 'bg-neo-white' },
]

export interface NotificationItem {
  id: string
  title: string
  time: string
  color: string
  unread: boolean
  page?: PageKey
}

export const notifications: NotificationItem[] = [
  { id: 'N-1', title: 'Batch A03 is due in 7 days', time: 'Today, 09:15', color: 'bg-neo-accent', unread: true, page: 'projects' },
  { id: 'N-2', title: 'Payment of $1,000.00 marked as Paid', time: '15 Dec 2026', color: 'bg-neo-secondary', unread: true, page: 'earnings' },
  { id: 'N-3', title: 'Shortlisted for English ASR Transcription', time: '12 Dec 2026', color: 'bg-neo-muted', unread: false, page: 'applications' },
  { id: 'N-4', title: 'Timesheet TS-4068 requires revision', time: '14 Dec 2026', color: 'bg-neo-white', unread: false, page: 'timesheets' },
]

export interface ActivityItem {
  id: string
  text: string
  time: string
  dotColor: string
}

export const recentActivity: ActivityItem[] = [
  { id: 'A-1', text: 'Submitted timesheet TS-4092 (5.5 hrs) for Greek TRX — Batch A', time: 'Today · 10:42', dotColor: 'bg-neo-accent' },
  { id: 'A-2', text: 'Payment PAY-1182 of $1,000.00 marked as Paid', time: '15 Dec · 16:40', dotColor: 'bg-neo-secondary' },
  { id: 'A-3', text: 'Application APP-2045 shortlisted for English ASR Transcription', time: '12 Dec · 13:10', dotColor: 'bg-neo-muted' },
  { id: 'A-4', text: 'Onboarding profile verified by Admin', time: '18 Nov · 11:05', dotColor: 'bg-black' },
]

export interface SupportTicket {
  id: string
  subject: string
  category: string
  status: 'Open' | 'In Progress' | 'Resolved'
  created: string
  lastUpdate: string
}

export const supportTickets: SupportTicket[] = [
  { id: 'TKT-412', subject: 'PAN / tax document upload format question', category: 'Profile & Verification', status: 'In Progress', created: '10 Dec 2026', lastUpdate: '12 Dec 2026' },
  { id: 'TKT-389', subject: 'Batch A02 self-inspection guideline clarification', category: 'Project Instructions', status: 'Resolved', created: '24 Nov 2026', lastUpdate: '25 Nov 2026' },
]

export interface DocumentItem {
  id: string
  name: string
  type: string
  status: 'Approved' | 'Under Review' | 'Not Submitted' | 'Resubmission Required'
  uploaded: string
}

export const documents: DocumentItem[] = [
  { id: 'DOC-1', name: 'Identity Proof (Passport)', type: 'Identity', status: 'Approved', uploaded: '12 Nov 2026' },
  { id: 'DOC-2', name: 'Address Proof (Utility Bill)', type: 'Address', status: 'Approved', uploaded: '12 Nov 2026' },
  { id: 'DOC-3', name: 'PAN / Tax Information', type: 'Payment / Tax', status: 'Not Submitted', uploaded: '—' },
  { id: 'DOC-4', name: 'Contributor Agreement (Signed)', type: 'Consent', status: 'Approved', uploaded: '14 Nov 2026' },
]
