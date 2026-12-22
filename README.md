# KAYITS Workforce — Freelancer Portal

Frontend-only Vue 3 prototype for the **KAYITS Workforce Management Platform** — freelancer onboarding, opportunities, applications, project assignments, assessments, timesheets, earnings, and support.

## Status

**Frontend-only prototype with illustrative dummy data.** No backend, database, or API integration yet. All interactions (apply, submit work, log time, upload document, open ticket) are simulated client-side with toast confirmations.

## Stack

Vue 3 · Vite 6 · TypeScript · Tailwind CSS 3 · `@lucide/vue` icons

## Design System

Copied from `hiring platform/docs/design-system.md` — **Neo-Brutalist**:
- Colors: `neo-cream` `#FFFDF5`, `neo-ink` `#000000`, `neo-accent` `#FF6B6B`, `neo-secondary` `#FFD93D`, `neo-muted` `#C4B5FD`
- Font: Space Grotesk
- 4px black outlines, hard offset shadows (`shadow-neo-sm/md/lg`), uppercase `font-black` headings, sticker badges, halftone/grid textures

## Layout

- **Left-hand sidebar** — grouped navigation (Workspace / My Work / Account), active neon state, contributor progress card
- **Topbar** — page title + breadcrumb, global search, notification dropdown, user chip
- **Responsive** — sidebar collapses into a mobile drawer below `lg`

## Pages

| Page | Contents |
|------|----------|
| Dashboard | Welcome banner, 4 KPI cards, onboarding checklist, active assignments with progress, recent activity, profile snapshot, skills, recommended opportunities, quick actions |
| Find Work | Search + category filters, opportunity cards, detail & apply modals |
| My Applications | Summary counts, status tabs, application records with actions |
| My Projects | Assignment tabs, task checklist, project instructions, submit-work modal |
| Onboarding | 6-step checklist, profile completion, document list, upload modal |
| Timesheets | Summary cards, entry table, log-work modal |
| Earnings | Summary, monthly earnings bar chart, payment records, CSV export demo |
| Assessments | Qualification cards, results / start-assessment modal |
| Messages | Inbox list, message detail, reply box |
| My Profile | Contributor banner, personal details, skills/languages, documents, account status, edit modal |
| Help & Support | FAQ cards, support tickets, new-ticket modal |

## Folder Structure

```
kayits-workforce/
├── src/
│   ├── components/
│   │   ├── ui/             # StatusBadge, ProgressBar, NeoModal
│   │   ├── Sidebar.vue
│   │   └── Topbar.vue
│   ├── pages/              # 11 page components
│   ├── lib/
│   │   ├── dummyData.ts    # All illustrative data
│   │   ├── nav.ts          # Navigation + page metadata
│   │   ├── state.ts        # Reactive navigation / toast state
│   │   ├── icons.ts        # Explicitly registered Lucide icons
│   │   └── site.ts         # Brand constants
│   ├── styles/index.css    # Design system tokens + utilities
│   ├── App.vue
│   └── main.ts
├── public/favicon.svg
├── tests/README.md
├── docs/design-system.md
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## Local Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # vue-tsc --noEmit && vite build
npm run preview
```

## Separation

Completely independent from `hiring platform/` (the static marketing site at kayits.org). No shared code, dependencies, env vars, or database.
