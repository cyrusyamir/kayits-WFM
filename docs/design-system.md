# Design System — KAYITS & Co.

**Project:** KAYITS & Co. — AI Data Services  
**Stack:** Vite + React + TypeScript + Tailwind CSS  
**Deployed:** kayits.org (Vercel)  
**Style:** Neobrutalist — bold black outlines, solid color blocks, heavy shadows, rotated decorative elements, sticker-like UI

---

## 1. Brand

| Token | Value | Usage |
|-------|-------|-------|
| Site Name | `KAYITS & Co.` | Header, footer, meta tags |
| Legal Name | `KAYITS` | Legal references |
| Domain | `kayits.org` | Canonical URL, email |
| Contact | `hello@kayits.org` | Enquiries, job applications |
| WhatsApp | `https://chat.whatsapp.com/...` | Community link |
| LinkedIn | `https://www.linkedin.com/company/kayits-co/` | Social |
| Tagline | *Turning human input into valuable data — AI data collection, transcription, annotation and validation services at scale.* | Footer, meta description |

---

## 2. Color Palette

Defined in `tailwind.config.js` under `theme.extend.colors`:

| Token | Hex | Role |
|-------|-----|------|
| `neo-cream` | `#FFFDF5` | Primary background (off-white) |
| `neo-ink` | `#000000` | Primary text, borders, shadows |
| `neo-accent` | `#FF6B6B` | Primary action (red/coral) — CTAs, badges |
| `neo-secondary` | `#FFD93D` | Secondary action (yellow) — accents, highlights |
| `neo-muted` | `#C4B5FD` | Tertiary (violet) — subtle surfaces |

**Usage rules:**
- `bg-neo-cream` for page backgrounds
- `border-4 border-black` on nearly every card, button, and section
- `text-black` for body copy; `font-black` (weight 900) for headings
- `neo-accent` / `neo-secondary` for filled buttons and decorative shapes

---

## 3. Typography

**Font family:** `Space Grotesk` (400, 500, 700, 900) — loaded from Google Fonts in `src/index.css`.

Global reset in `src/index.css`:
```css
* { font-family: 'Space Grotesk', sans-serif; }
```

| Utility | Meaning | Example |
|---------|---------|---------|
| `font-black` | Weight 900 | Headings, badges, buttons |
| `font-bold` | Weight 700 | Body emphasis, section text |
| `uppercase` | Text transform | Nearly all UI text |
| `tracking-tight` | Tight letter spacing | Hero headlines |
| `tracking-wide` | Wide letter spacing | Buttons, badges, small UI |
| `tracking-widest` | Widest spacing | Tiny labels, capsule text |
| `leading-[0.9]` | Tight line height | Oversized headlines |
| `text-stroke` | `-webkit-text-stroke: 2px #000` | Outlined text (hero, footer) |

**Heading scale (hero):**
- `text-4xl sm:text-6xl md:text-7xl lg:text-8xl` — responsive oversized type

**Body:**
- `text-base sm:text-lg` — paragraph copy
- `text-black/80`, `text-black/70`, `text-black/60` — opacity variants for hierarchy

---

## 4. Borders & Shadows

**Border:** `border-4 border-black` (4px solid black) is the signature stroke applied to cards, buttons, sections, and decorative shapes.

**Shadows** (`tailwind.config.js`):

| Token | Offset | Use |
|-------|--------|-----|
| `shadow-neo-sm` | `4px 4px 0px 0px #000` | Small cards, buttons |
| `shadow-neo-md` | `8px 8px 0px 0px #000` | Dropdowns, medium surfaces |
| `shadow-neo-lg` | `12px 12px 0px 0px #000` | Large cards, hero shapes |
| `shadow-neo-xl` | `16px 16px 0px 0px #000` | Prominent elements |

**Interaction pattern (buttons):**
- `active:translate-x-1 active:translate-y-1 active:shadow-none` — button press pushes down and shadow disappears
- `hover:bg-[#ff5252]` / `hover:bg-[#ffd232]` — accent color shift on hover
- `transition-all duration-100` — snappy 100ms transitions

---

## 5. Component Primitives

### Buttons (`src/lib/ui.ts`)

| Export | Base Color | Hover | Use |
|--------|-----------|-------|-----|
| `BTN_RED` | `bg-neo-accent` | `#ff5252` | Primary CTAs (Start a project, Apply now) |
| `BTN_YELLOW` | `bg-neo-secondary` | `#ffd232` | Secondary actions (Explore services) |
| `BTN_VIOLET` | `bg-neo-muted` | `#c4a9ff` | Tertiary actions |
| `BTN_BLACK` | `bg-black` | `#1a1a1a` | Dark variant (CTA section) |

All buttons share: `text-black font-black uppercase text-sm tracking-wide px-6 py-3 border-4 border-black shadow-neo-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-100`

### Badges / Stickers

Pattern seen in HeroSection and SubPageBanner:
```tsx
<span className="inline-block w-fit bg-neo-accent border-4 border-black rounded-full px-4 py-1.5 font-black uppercase text-xs tracking-widest shadow-neo-sm rotate-[-2deg]">
  AI Data · Research · Workforce · Technology
</span>
```
- Capsule shape (`rounded-full`)
- `rotate-[-2deg]` or `rotate-[-3deg]` for sticker effect
- `border-4 border-black` + shadow

### Decorative Shapes

- Absolute-positioned squares/circles with `bg-neo-secondary border-4 border-black rotate-12 opacity-60`
- `hidden lg:block` — desktop-only decoration
- `Star` icon (lucide-react) with `animate-spin-slow` in banners and CTAs

---

## 6. Layout Components

### `SubPageLayout` (`src/components/SubPageLayout.tsx`)
Wrapper for all subpages (about, jobs, projects, terms, privacy):
```
<min-h-screen bg-neo-cream>
  <header><Navbar /></header>
  <main>{children}</main>
  <Footer />
</min-h-screen>
```

### `SubPageBanner` (`src/components/SubPageBanner.tsx`)
Page header band for subpages:
- Props: `badge`, `badgeClass` (default `bg-neo-secondary`), `bandClass` (default `bg-neo-accent`), `texture` (`'halftone'` \| `'halftone-white'` \| `'grid'`), `starClass`
- Contains: badge sticker, heading children, decorative star + shapes
- Background: solid color (`border-b-4 border-black`) with optional texture overlay

### `SubPageCta` (`src/components/SubPageCta.tsx`)
Bottom CTA band on subpages:
- Props: `bandClass` (default `bg-black`), `heading`, `actions`
- Dark band with `border-t-4 border-black`, halftone texture, decorative arrow + star

---

## 7. Background Textures (`src/index.css`)

| Class | Effect |
|-------|--------|
| `bg-grid-lines` | 40px grid, `rgba(0,0,0,0.12)` lines |
| `bg-halftone` | Black dots, 30px spacing |
| `bg-halftone-white` | White dots, 30px spacing |

Used as subtle overlays on sections and banners.

---

## 8. Animations

Defined in `tailwind.config.js` and `src/index.css`:

| Animation | Duration | Use |
|-----------|----------|-----|
| `animate-marquee` | 25s linear infinite | Horizontal scrolling marquee |
| `animate-spin-slow` | 10s linear infinite | Decorative star rotation |
| `animate-neo-pop` | 180ms ease-out | Entrance pop (opacity + translateY + scale) |

**Reduced motion:** All animations disabled under `@media (prefers-reduced-motion: reduce)`.

---

## 9. Page Structure

**Home page (`src/pages/Home.tsx`):**
```
HeroSection
Marquee
CapabilitiesGrid
ServiceHub
ProcessSteps
ValueProps
CTASection
Footer
```

**Subpages (about, jobs, projects, terms, privacy):**
```
SubPageLayout
  SubPageBanner (badge + heading)
  page-specific content
  SubPageCta (dark band + CTA)
Footer
```

**Routes** (`src/App.tsx`): `/`, `/about`, `/jobs`, `/jobs/:slug`, `/projects`, `/terms`, `/privacy`, `*` → Home

---

## 10. Component Inventory

| Component | File | Purpose |
|-----------|------|---------|
| `Navbar` | `src/components/Navbar.tsx` | Desktop bar + full-screen mobile slide-over menu |
| `Footer` | `src/components/Footer.tsx` | Brand, page links, contact (email/LinkedIn/WhatsApp) |
| `HeroSection` | `src/components/HeroSection.tsx` | Home hero with sticker badge, headline, CTAs |
| `JobCard` | `src/components/JobCard.tsx` | Job listing card with number strip, highlights, apply button |
| `JobDetail` | `src/pages/JobDetail.tsx` | Individual job page with sections + sticky apply sidebar |
| `CTASection` | `src/components/CTASection.tsx` | Home CTA band (Let's talk / Project in mind) |
| `Marquee` | `src/components/Marquee.tsx` | Scrolling text ticker |
| `CapabilitiesGrid` | `src/components/CapabilitiesGrid.tsx` | Service capability cards |
| `ServiceHub` | `src/components/ServiceHub.tsx` | Service overview |
| `ProcessSteps` | `src/components/ProcessSteps.tsx` | Numbered process steps |
| `ValueProps` | `src/components/ValueProps.tsx` | Value proposition cards |
| `UnderConstructionBanner` | `src/components/UnderConstructionBanner.tsx` | Optional site-under-construction banner |
| `Logo` | `src/components/Logo.tsx` | SVG favicon logo mark |
| `WhatsAppIcon` | `src/components/WhatsAppIcon.tsx` | WhatsApp brand icon |
| `SocialBtn` | `src/components/SocialBtn.tsx` | Social share button |
| `SubPageLayout` | `src/components/SubPageLayout.tsx` | Subpage shell |
| `SubPageBanner` | `src/components/SubPageBanner.tsx` | Subpage header band |
| `SubPageCta` | `src/components/SubPageCta.tsx` | Subpage footer CTA band |
| `LegalCard` | `src/components/LegalCard.tsx` | Terms/privacy page card |
| `ProcessSteps` | `src/components/ProcessSteps.tsx` | Numbered steps |
| `ServiceHub` | `src/components/ServiceHub.tsx` | Services grid |
| `ValueProps` | `src/components/ValueProps.tsx` | Value props |

---

## 11. Jobs Data Structure (`src/lib/jobs.ts`)

```ts
interface Job {
  title: string
  summary: string
  highlights: string[]
  sections: JobSection[]   // { heading, paragraphs[], bullets[] }
  order: number
  link?: string             // external application URL
}
```

- Stored as markdown files with YAML frontmatter in `/jobs/` folder
- Parsed at build time via `import.meta.glob('/jobs/*.md', { eager: true, query: '?raw' })`
- Sorted by `order` then title
- **Note:** The `jobs/` folder is intentionally left untouched as the static source of job data.

---

## 12. Do's and Don'ts

**Do:**
- Use `border-4 border-black` on cards, buttons, and sections
- Use `font-black` (900) with `uppercase` for nearly all UI text
- Apply `shadow-neo-sm` (or larger) + `active:translate-x-1 active:translate-y-1 active:shadow-none` on buttons
- Rotate decorative elements (`rotate-12`, `rotate-[-2deg]`, etc.) for the neobrutalist sticker effect
- Keep backgrounds `neo-cream` with optional `bg-grid-lines` / `bg-halftone` texture

**Don't:**
- Use rounded corners beyond `rounded-full` on badges — the style is sharp/square
- Use soft gradients or glassmorphism — stick to solid colors
- Use thin borders — everything is `border-4` minimum
- Use light gray text on light backgrounds — maintain high contrast (`text-black` / `text-white`)

---

## 13. File Locations

```
tailwind.config.js     — Design tokens (colors, fonts, shadows, animations)
src/index.css          — Global reset, textures, custom animations
src/lib/ui.ts          — Button class presets (BTN_RED, BTN_YELLOW, etc.)
src/lib/site.ts        — Brand constants (name, domain, email, social)
src/components/        — All UI components
src/pages/             — Page-level components
src/lib/jobs.ts        — Job data parsing and types
public/                — Static assets (favicon, og-kayits.png, sitemap.xml)