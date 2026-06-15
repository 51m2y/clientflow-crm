# ClientFlow CRM — Full Build Brief for Codex

## What this document is
Complete instructions to build a premium SaaS CRM demo using Next.js 14 +
TypeScript + Tailwind CSS + shadcn/ui. This is Portfolio Demo #4 — the most
technically impressive project in the portfolio.

It must feel like a real funded startup product — not a student project.
Inspiration: HubSpot, Notion, Linear, Stripe Dashboard.

---

## Brand Identity

### Name
ClientFlow CRM

### Tagline
"Manage Leads. Grow Relationships. Close More Deals."

### Sub-tagline
"The CRM built for teams that move fast."

### Demo account credentials (pre-fill on login page)
```
Email:    demo@clientflow.io
Password: demo1234
Company:  Apex Agency — Lusaka, Zambia
```

### Demo company context (used in all mock data)
```
Company:   Apex Agency
Industry:  Digital Marketing & Web Development
Location:  Lusaka, Zambia
Team size: 6 members
```

---

## Tech Stack

```
Framework:      Next.js 14 (App Router)
Language:       TypeScript
Styling:        Tailwind CSS + shadcn/ui
Charts:         Recharts
Drag & Drop:    @dnd-kit/core + @dnd-kit/sortable
Command Palette: cmdk
Onboarding tour: driver.js
State:          Zustand (leads, tasks, pipeline, UI state)
Icons:          Lucide React
Fonts:          Inter (all weights) via next/font/google
Deploy:         Vercel-ready
```

---

## Design System

### Default theme: Light (like HubSpot / Notion)
### Dark mode: fully supported, toggle in Settings + top nav

### Color palette (CSS custom properties + Tailwind config)
```js
// tailwind.config.ts — extend colors
colors: {
  cf: {
    // Light mode
    bg:         '#F9FAFB',   // page background
    surface:    '#FFFFFF',   // card / panel background
    border:     '#E5E7EB',   // subtle borders
    text:       '#111827',   // primary text
    muted:      '#6B7280',   // secondary text
    // Accent
    blue:       '#2563EB',   // primary action — buttons, links, active states
    'blue-hover':'#1D4ED8',
    'blue-light':'#EFF6FF',  // hover backgrounds on nav items
    green:      '#16A34A',   // success, won deals
    red:        '#DC2626',   // error, lost deals, overdue
    amber:      '#D97706',   // warning, stalled deals
    purple:     '#7C3AED',   // AI assistant accent
    // Dark mode overrides (applied via .dark class on html)
    'dark-bg':       '#0F1117',
    'dark-surface':  '#1A1D27',
    'dark-border':   '#2D3148',
    'dark-text':     '#F3F4F6',
    'dark-muted':    '#9CA3AF',
  }
}
```

### Typography
```
Font:    Inter (all weights 400–800)
Scale:   12 / 13 / 14 / 16 / 18 / 24 / 32 / 48px
Headings: font-semibold, tight tracking
Body:    font-normal, relaxed leading
```

### shadcn/ui components to install
```
npx shadcn-ui@latest add button input label card badge
  avatar dropdown-menu dialog sheet tabs select
  checkbox tooltip popover separator skeleton
  command table progress
```

---

## Dark Mode Persistence

### In app/layout.tsx — before any CSS renders:
```tsx
<script dangerouslySetInnerHTML={{
  __html: `
    (function() {
      var t = localStorage.getItem('cf-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', t === 'dark');
      localStorage.setItem('cf-theme', t);
    })();
  `
}} />
```

### Theme toggle (top nav + settings):
```tsx
'use client'
export function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle('dark')
    localStorage.setItem('cf-theme', isDark ? 'dark' : 'light')
  }
  return <button onClick={toggle}>...</button>
}
```

---

## Zustand Store Structure

```ts
// store/useAppStore.ts
interface AppStore {
  // Leads
  leads: Lead[]
  addLead: (lead: Lead) => void
  updateLead: (id: string, updates: Partial<Lead>) => void
  deleteLead: (id: string) => void

  // Pipeline
  pipelineStages: Stage[]
  moveCard: (leadId: string, toStage: string) => void

  // Tasks
  tasks: Task[]
  addTask: (task: Task) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void

  // UI
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  commandOpen: boolean
  setCommandOpen: (open: boolean) => void
  aiPanelOpen: boolean
  setAiPanelOpen: (open: boolean) => void
}
```

---

## Data Files (/data/*.ts)

### /data/leads.ts
```ts
export const mockLeads: Lead[] = [
  { id: '1',  name: 'Mwila Banda',      company: 'ZamTech Solutions',    email: 'mwila@zamtech.zm',      phone: '+260 97 111 2233', status: 'Qualified',      value: 8500,  assignedTo: 'Chanda M.', source: 'LinkedIn',  lastContact: '2026-06-01', tags: ['Enterprise', 'Hot'] },
  { id: '2',  name: 'Grace Phiri',       company: 'Copper Belt Mining',   email: 'grace@cbmining.zm',     phone: '+260 96 222 3344', status: 'Proposal Sent',  value: 22000, assignedTo: 'Natasha B.', source: 'Referral',  lastContact: '2026-05-28', tags: ['Enterprise'] },
  { id: '3',  name: 'Tendai Moyo',       company: 'Savanna Logistics',    email: 't.moyo@savanna.co.zm',  phone: '+260 95 333 4455', status: 'Contacted',      value: 4200,  assignedTo: 'Chanda M.', source: 'Website',   lastContact: '2026-05-30', tags: ['SME'] },
  { id: '4',  name: 'Brian Daka',        company: 'Lusaka Properties',    email: 'b.daka@lprop.zm',       phone: '+260 97 444 5566', status: 'New Lead',       value: 12000, assignedTo: 'Kelvin D.', source: 'Cold Email', lastContact: '2026-06-03', tags: ['Warm'] },
  { id: '5',  name: 'Chipo Mutale',      company: 'African Sun Hotels',   email: 'cmutale@africansun.zm', phone: '+260 96 555 6677', status: 'Negotiation',    value: 35000, assignedTo: 'Natasha B.', source: 'LinkedIn',  lastContact: '2026-06-02', tags: ['Enterprise', 'Hot'] },
  { id: '6',  name: 'Patrick Nkosi',     company: 'Ndola Cement Ltd',     email: 'pnkosi@ndolacement.zm', phone: '+260 95 666 7788', status: 'Closed Won',     value: 18000, assignedTo: 'Chanda M.', source: 'Referral',  lastContact: '2026-05-20', tags: ['Won'] },
  { id: '7',  name: 'Thandiwe Lungu',    company: 'Victoria Falls Tours', email: 'tl@vftours.zm',         phone: '+260 97 777 8899', status: 'Closed Lost',    value: 6500,  assignedTo: 'Kelvin D.', source: 'Website',   lastContact: '2026-05-15', tags: ['Lost'] },
  { id: '8',  name: 'Joseph Mwamba',     company: 'Kafue Textiles',       email: 'jmwamba@kafuetex.zm',   phone: '+260 96 888 9900', status: 'Qualified',      value: 9800,  assignedTo: 'Natasha B.', source: 'Cold Email', lastContact: '2026-06-04', tags: ['Warm'] },
]
```

### /data/clients.ts
```ts
export const mockClients: Client[] = [
  { id: 'c1', name: 'Patrick Nkosi',   company: 'Ndola Cement Ltd',       industry: 'Manufacturing', email: 'pnkosi@ndolacement.zm', phone: '+260 95 666 7788', status: 'Active',   value: 18000, since: '2025-11-01', assignedTo: 'Chanda M.' },
  { id: 'c2', name: 'Mutinta Chileshe',company: 'First National Bank ZM', industry: 'Finance',       email: 'm.chileshe@fnbzm.com',  phone: '+260 97 123 4567', status: 'Active',   value: 45000, since: '2024-03-15', assignedTo: 'Natasha B.' },
  { id: 'c3', name: 'Lemmy Kapasa',    company: 'Zambia Breweries',       industry: 'FMCG',          email: 'lkapasa@zambrew.zm',    phone: '+260 96 234 5678', status: 'Active',   value: 28000, since: '2025-01-20', assignedTo: 'Chanda M.' },
  { id: 'c4', name: 'Grace Tembo',     company: 'Shoprite Zambia',        industry: 'Retail',        email: 'gtembo@shoprite.zm',    phone: '+260 95 345 6789', status: 'Inactive', value: 12000, since: '2024-08-10', assignedTo: 'Kelvin D.' },
]
```

### /data/tasks.ts
```ts
export const mockTasks: Task[] = [
  { id: 't1', title: 'Follow up with Chipo Mutale re: proposal',  description: 'She requested revised pricing on the Enterprise plan.', dueDate: '2026-06-09', priority: 'High',   status: 'Pending',   assignedTo: 'Natasha B.', relatedLead: '5' },
  { id: 't2', title: 'Send contract to Patrick Nkosi',            description: 'Deal closed — legal to review first.',                   dueDate: '2026-06-08', priority: 'High',   status: 'Pending',   assignedTo: 'Chanda M.', relatedLead: '6' },
  { id: 't3', title: 'Onboarding call — Mutinta Chileshe',        description: '30-min Zoom, send calendar invite.',                     dueDate: '2026-06-10', priority: 'Medium', status: 'Pending',   assignedTo: 'Natasha B.', relatedLead: null },
  { id: 't4', title: 'Cold email batch — manufacturing sector',   description: '20 contacts from Lusakabiz.com directory.',              dueDate: '2026-06-12', priority: 'Low',    status: 'Pending',   assignedTo: 'Kelvin D.', relatedLead: null },
  { id: 't5', title: 'Update pitch deck for Q3',                  description: 'Add new case studies and testimonials.',                  dueDate: '2026-06-06', priority: 'Medium', status: 'Completed', assignedTo: 'Chanda M.', relatedLead: null },
]
```

### /data/team.ts
```ts
export const mockTeam: TeamMember[] = [
  { id: 'u1', name: 'Chanda Mwila',   role: 'Sales Director',   email: 'chanda@apexagency.zm',   avatar: 'CM', status: 'online'  },
  { id: 'u2', name: 'Natasha Banda',  role: 'Account Manager',  email: 'natasha@apexagency.zm',  avatar: 'NB', status: 'online'  },
  { id: 'u3', name: 'Kelvin Daka',    role: 'Sales Rep',        email: 'kelvin@apexagency.zm',   avatar: 'KD', status: 'away'    },
  { id: 'u4', name: 'Grace Phiri',    role: 'Marketing Lead',   email: 'grace@apexagency.zm',    avatar: 'GP', status: 'offline' },
  { id: 'u5', name: 'Brian Tembo',    role: 'Sales Rep',        email: 'brian@apexagency.zm',    avatar: 'BT', status: 'online'  },
  { id: 'u6', name: 'Demo User',      role: 'Admin',            email: 'demo@clientflow.io',     avatar: 'DU', status: 'online'  },
]
```

### /data/analytics.ts
```ts
export const revenueData = [
  { month: 'Jan', revenue: 12400, target: 15000 },
  { month: 'Feb', revenue: 18200, target: 15000 },
  { month: 'Mar', revenue: 14800, target: 18000 },
  { month: 'Apr', revenue: 22600, target: 18000 },
  { month: 'May', revenue: 19400, target: 20000 },
  { month: 'Jun', revenue: 31200, target: 22000 },
]

export const leadSourceData = [
  { source: 'LinkedIn',   value: 38 },
  { source: 'Referral',   value: 27 },
  { source: 'Website',    value: 19 },
  { source: 'Cold Email', value: 11 },
  { source: 'Other',      value: 5  },
]

export const conversionData = [
  { month: 'Jan', rate: 18 },
  { month: 'Feb', rate: 24 },
  { month: 'Mar', rate: 21 },
  { month: 'Apr', rate: 29 },
  { month: 'May', rate: 26 },
  { month: 'Jun', rate: 34 },
]

export const pipelineValueByStage = [
  { stage: 'New Lead',      value: 24500 },
  { stage: 'Contacted',     value: 18200 },
  { stage: 'Qualified',     value: 32800 },
  { stage: 'Proposal Sent', value: 57000 },
  { stage: 'Negotiation',   value: 35000 },
]
```

### /data/activity.ts
```ts
export const mockActivity = [
  { id: 'a1', type: 'deal_won',    icon: '🤝', text: 'Deal closed with Ndola Cement Ltd',          time: '2 hours ago',   user: 'Chanda M.'  },
  { id: 'a2', type: 'lead_added',  icon: '➕', text: 'New lead added: Brian Daka — Lusaka Properties', time: '4 hours ago', user: 'Kelvin D.'  },
  { id: 'a3', type: 'email',       icon: '📧', text: 'Follow-up email sent to Chipo Mutale',       time: '6 hours ago',   user: 'Natasha B.' },
  { id: 'a4', type: 'call',        icon: '📞', text: 'Call logged with Grace Phiri — 18 mins',     time: 'Yesterday',     user: 'Natasha B.' },
  { id: 'a5', type: 'task_done',   icon: '✅', text: 'Task completed: Update pitch deck for Q3',   time: 'Yesterday',     user: 'Chanda M.'  },
  { id: 'a6', type: 'meeting',     icon: '📅', text: 'Meeting scheduled with African Sun Hotels',  time: '2 days ago',    user: 'Natasha B.' },
]
```

### /data/messages.ts
```ts
export const mockMessages = [
  {
    id: 'm1', from: 'Natasha Banda', avatar: 'NB', time: '10:32 AM', unread: true,
    thread: [
      { sender: 'Natasha Banda', text: 'Hey — just got off the phone with Chipo. She wants revised pricing by EOD.', time: '10:32 AM' },
      { sender: 'Demo User',     text: 'On it. Will send her a new proposal within the hour.',                        time: '10:35 AM' },
    ]
  },
  {
    id: 'm2', from: 'Kelvin Daka', avatar: 'KD', time: '09:15 AM', unread: true,
    thread: [
      { sender: 'Kelvin Daka', text: 'Brian Daka at Lusaka Properties is very warm — I think he\'s ready to move to Qualified.', time: '09:15 AM' },
    ]
  },
  {
    id: 'm3', from: 'Chanda Mwila', avatar: 'CM', time: 'Yesterday', unread: false,
    thread: [
      { sender: 'Chanda Mwila', text: 'Great Q2 everyone. We hit K127,400 in closed revenue. Details in the analytics tab.', time: 'Yesterday' },
    ]
  },
]
```

### /data/notifications.ts
```ts
export const mockNotifications = [
  { id: 'n1', type: 'warning', text: 'Deal stalled: Chipo Mutale — no activity for 5 days',     time: '1 hour ago',  read: false },
  { id: 'n2', type: 'alert',   text: 'Task overdue: Send contract to Patrick Nkosi',             time: '3 hours ago', read: false },
  { id: 'n3', type: 'info',    text: 'New lead assigned to you: Brian Daka — Lusaka Properties', time: '4 hours ago', read: false },
  { id: 'n4', type: 'success', text: 'Deal won: Ndola Cement Ltd — K18,000',                    time: '2 hours ago', read: true  },
  { id: 'n5', type: 'info',    text: 'Mutinta Chileshe onboarding call confirmed for June 10',   time: 'Yesterday',   read: true  },
]
```

---

## Page Specifications

### Page 1 — / (Landing Page)

A full marketing landing page — separate from the app.

**Sections:**
1. Navbar: Logo + links (Features / Pricing / About) + "Log In" + "Start Free Trial" (blue)
2. Hero: Bold headline "Close More Deals. From Anywhere." + sub + "Start Free Trial" + "View Demo →" + dashboard screenshot mockup
3. Social proof bar: "Trusted by 500+ growing businesses across Africa"
4. Features grid (6 cards): Pipeline Management / Lead Tracking / Team Collaboration / Analytics / AI Insights / Mobile Ready
5. Dashboard preview screenshot (full-width, slightly tilted, drop shadow — like Stripe's homepage)
6. Pricing section (3 tiers): Starter K299/mo / Growth K599/mo / Enterprise K999/mo — annual toggle with 20% savings
7. Testimonials (3 — Zambian businesses)
8. Final CTA: "Start your free 14-day trial. No credit card required."
9. Footer: links, social, copyright

**Design note:** Light, clean, professional — HubSpot energy. Not dark.

---

### Page 2 — /login

- Clean centered card on light grey background
- ClientFlow logo top
- Email + Password fields (shadcn/ui Input)
- "Remember me" checkbox
- "Forgot password?" link (goes to /forgot-password — static page)
- "Log In" button (full width, blue)
- Divider: "or"
- "Try Demo Account" button (outline) — pre-fills `demo@clientflow.io` / `demo1234` and submits
- "Don't have an account? Sign up →"
- On submit: validates fields → redirects to /onboarding (first time) or /dashboard

---

### Page 3 — /signup

- Same card layout as login
- Fields: Full Name / Company Name / Email / Password / Confirm Password
- "Create Account" button
- On submit → redirect to /onboarding

---

### Page 4 — /onboarding (3-step wizard)

Show only once per session (sessionStorage `cf-onboarded`).

```
Step 1 — "Set up your workspace"
  Company name (pre-filled from signup)
  Industry (dropdown)
  Team size (dropdown: 1 / 2–5 / 6–20 / 20+)

Step 2 — "Invite your team"
  Email input + "Add" button
  Shows avatar chips for added emails
  "Skip for now" link

Step 3 — "Import your first lead"
  Name / Company / Email / Value fields
  "Add Lead" button
  "Skip — I'll do this later" link

Final: "You're all set! 🎉" → "Go to Dashboard"
```

Progress bar at top (1/3 → 2/3 → 3/3).

---

### Page 5 — /dashboard

**Layout:** Sidebar (left) + Top nav (top) + Main content area

**Top nav:**
- Search bar (opens command palette on focus or Cmd+K)
- Notification bell (red badge with unread count)
- "+" quick-add button (dropdown: Add Lead / Add Task / Log Call)
- User avatar + dropdown (Profile / Settings / Log Out)
- Theme toggle

**Sidebar:**
- Logo top
- Collapse toggle (icon-only mode when collapsed)
- Nav items with icons: Dashboard / Leads / Pipeline / Clients / Tasks / Calendar / Analytics / Messages / Settings
- Active state: blue background pill
- Bottom: user avatar + name + "Log Out"

**Overview cards (4):**
```
Total Leads:    47   (+8 this month ↑)
Active Clients: 12   (+2 this month ↑)
Revenue (MTD):  K31,200  (+18% vs last month ↑)
Tasks Due:      3    (2 overdue — red badge)
```
Each card: icon, value, trend arrow + percentage, sparkline mini-chart.

**Charts row:**
- Left (60%): Monthly Revenue line chart with target line — period toggle: 7d / 30d / 90d / 1y
- Right (40%): Lead Sources donut chart

**Bottom row:**
- Left: Recent Activity feed (from /data/activity.ts — with type icons)
- Right: Upcoming Tasks list (next 3 due, with priority badges + overdue in red)

**Driver.js tour (first login only — sessionStorage `cf-tour-done`):**
```
Step 1: Sidebar — "Navigate between modules here"
Step 2: Overview cards — "Your key metrics at a glance"
Step 3: Revenue chart — "Track performance over time"
Step 4: Quick-add button — "Add leads and tasks instantly"
```

---

### Page 6 — /leads (Leads Management)

**Table features:**
- Search input (filters name/company/email live)
- Filter dropdowns: Status / Assigned To / Source / Tag
- Sort: click column headers (name, value, last contact)
- Show/hide columns toggle (dropdown checkbox list)
- "Export CSV" button (non-functional — shows toast "Export feature available in Pro plan")
- "+ Add Lead" button (opens modal)

**Table columns:**
Name | Company | Email | Status | Value (K) | Assigned To | Last Contact | Tags | Actions (⋯)

**Status badges (colour-coded):**
- New Lead → grey
- Contacted → blue
- Qualified → purple
- Proposal Sent → amber
- Negotiation → orange
- Closed Won → green
- Closed Lost → red

**Actions dropdown per row:**
Edit / Move to Pipeline / Log Call / Send Email / Delete

**Add/Edit Lead modal (shadcn Dialog):**
Fields: Name / Company / Email / Phone / Status / Value / Assigned To / Source / Tags / Notes
Validation: React Hook Form + Zod.

**Lead detail slide-over (shadcn Sheet — opens from right):**
On clicking a lead name:
- Full contact info
- Activity timeline (calls, emails, meetings logged)
- Notes section (add/view notes)
- AI Assistant panel toggle button

---

### Page 7 — /pipeline (Sales Pipeline — Kanban)

**7 columns (stages):**
New Lead → Contacted → Qualified → Proposal Sent → Negotiation → Closed Won → Closed Lost

**Drag and drop:** @dnd-kit/core + @dnd-kit/sortable
- Drag cards between columns
- Column header: stage name + card count + total value (K)
- On drop: updates Zustand store

**Lead card shows:**
- Name + company
- Value badge (K)
- Assigned avatar
- Last contact date
- Priority indicator dot

**Quick actions on card hover:**
Edit (pencil) / Move stage (arrows) / Delete (trash)

**Closed Won / Closed Lost columns:**
- Won: green header, confetti animation on drop (canvas-confetti)
- Lost: red header, "Mark as Lost" reason modal

**Add lead to pipeline:** "+" button in "New Lead" column header.

---

### Page 8 — /clients (Client Directory)

- Search + filter by industry / status / assigned to
- Client cards grid (not table — more visual)
- Each card: avatar initials, name, company, industry badge, status, total value, assigned to, "View Details →"
- Client detail slide-over: contact info, deal history, tasks, activity timeline

---

### Page 9 — /tasks (Task Manager)

**Two views (tab toggle): List / Board (Kanban: To Do / In Progress / Done)**

**List view:**
- Filter: Priority / Assigned To / Status / Due Date
- Each row: checkbox (mark complete), title, priority badge, due date, assigned avatar, related lead link, delete
- Overdue tasks highlighted in red
- "+ Add Task" button → modal

**Board view:**
- 3 columns: To Do / In Progress / Done
- Drag cards between columns (@dnd-kit)

**Add Task modal:**
Fields: Title / Description / Due Date / Priority (High/Medium/Low) / Assign To / Related Lead (dropdown)

---

### Page 10 — /calendar

**Views:** Month (default) / Week / Day — tab toggle

**Implementation:** Custom CSS grid calendar (no library — keeps bundle small)

**Month view:**
- Grid: 7 columns (days) × 5–6 rows (weeks)
- Events shown as coloured pills on date cells
- Click date → shows events for that day in a side panel
- Click event → opens detail modal

**Pre-populated events (from mock data):**
```
Jun 9:  Follow-up call — Chipo Mutale (amber)
Jun 10: Onboarding call — Mutinta Chileshe (blue)
Jun 12: Cold email batch deadline (grey)
Jun 15: Team standup (green)
Jun 18: Proposal deadline — African Sun Hotels (amber)
Jun 22: Q3 strategy meeting (blue)
```

**Add event:** "+" button → modal: Title / Date / Time / Type / Related Lead / Notes

---

### Page 11 — /analytics (Analytics Dashboard)

**KPI row (4 cards):**
```
Total Revenue (YTD):  K127,400  (+34% YoY ↑)
Avg Deal Size:        K15,925   (+12% ↑)
Conversion Rate:      34%       (+8pts ↑)
Avg Sales Cycle:      18 days   (−3 days ↓ = good)
```

**Charts (full page layout):**

1. Revenue vs Target — Recharts ComposedChart (bar + line) — period toggle
2. Lead Conversion Funnel — horizontal bar chart showing stage dropoff
3. Lead Sources — Recharts PieChart with legend
4. Sales by Team Member — Recharts BarChart (horizontal)
5. Conversion Rate Trend — Recharts LineChart (6 months)
6. Pipeline Value by Stage — Recharts BarChart

**Revenue Forecasting section:**
```
Based on current pipeline:
Likely close (>70%):      K57,000  (Negotiation stage)
Possible close (40–70%):  K32,800  (Qualified stage)
Total forecast:           K89,800

Progress bar towards K100,000 quarterly target: 89.8%
```

---

### Page 12 — /messages (Messages Center)

**Two-column layout:**
- Left: conversation list (avatar, name, last message preview, timestamp, unread badge)
- Right: active conversation thread

**Thread view:**
- Message bubbles (sent right / received left)
- Timestamps
- Reply input at bottom (textarea + send button)
- On send: appends message to thread (Zustand state)

**Top of messages:** Unread count badge — "2 unread messages"

**Notification dropdown (bell icon in top nav):**
- List of notifications from /data/notifications.ts
- Colour-coded by type (red = alert, amber = warning, blue = info, green = success)
- "Mark all as read" button
- Clicking a notification navigates to the relevant page

---

### Page 13 — /settings

**Tabs:** Profile / Team / Billing / Notifications / Appearance

**Profile tab:**
- Avatar (initials, no upload needed)
- Name / Email / Company / Role / Phone
- "Save Changes" button → toast confirmation

**Team tab:**
- List of team members (from /data/team.ts)
- Online status indicator (green dot / amber / grey)
- "Invite Member" button → modal with email input
- Remove member button

**Billing tab (mockup):**
```
Current Plan: Growth — K599/month
Next billing date: July 1, 2026
Usage: 6/20 team seats used

[Progress bar: 30% of seats used]

[Upgrade to Enterprise →]  [Cancel Plan]

Payment method: •••• •••• •••• 4242 (Visa)
[Update payment method]
```

**Notifications tab:**
Toggle switches for:
- Email notifications (new lead assigned / deal won / task overdue)
- In-app notifications
- Weekly digest email

**Appearance tab:**
- Theme: Light / Dark / System (radio buttons)
- Sidebar: Expanded / Collapsed default
- Density: Comfortable / Compact (changes table row height)

---

## AI Assistant Panel

**Trigger:** "✨ AI Insights" button in Lead detail slide-over + Pipeline card hover

**Panel (right-side overlay, 320px wide):**

```
Header: "ClientFlow AI  ✨"  [Close ×]

For selected lead: Chipo Mutale — African Sun Hotels

──────────────────────────────
📊 Lead Score: 91/100
   High conversion probability

⏰ Last contacted: 4 days ago
   Follow-up recommended today

💡 Similar deals in your pipeline
   closed after a live demo call

🔔 Hotel sector budgets typically
   finalise end of Q2 — act fast
──────────────────────────────

Suggested actions:
[Schedule Follow-up]
[Send Proposal Template]
[Mark as Priority Deal]

──────────────────────────────
Ask ClientFlow AI...
[_________________________________]
[Ask →]
```

**On "Ask →" submit:**
- Show typing indicator (3 animated dots, 1.2s)
- Then show canned response based on keywords:
  - "follow up" → "Based on the lead's engagement pattern, Tuesday morning is the optimal time to reach out."
  - "proposal" → "Your last proposal for a similar hotel chain closed at K28,000. Consider anchoring at K38,000."
  - "competitor" → "This company was previously using a local agency. Emphasise your reporting and analytics."
  - default → "I recommend scheduling a discovery call to better understand their Q3 priorities."

---

## Command Palette (Cmd+K / Ctrl+K)

**Implementation:** cmdk library

**Opens:** On Cmd+K or clicking the search bar in top nav

**Commands:**
```
Navigation:
  Go to Dashboard
  Go to Leads
  Go to Pipeline
  Go to Clients
  Go to Tasks
  Go to Analytics
  Go to Messages
  Go to Settings

Actions:
  Add New Lead
  Add New Task
  Log a Call
  View Notifications

Search results:
  (typing filters leads by name/company in real time)
```

**Styling:** Modal overlay, dark background regardless of theme, monospace font for shortcuts.

---

## Keyboard Shortcuts

**`?` key** opens a modal listing all shortcuts:

```
Navigation:
  G then D    Go to Dashboard
  G then L    Go to Leads
  G then P    Go to Pipeline
  G then A    Go to Analytics

Actions:
  Cmd+K       Open command palette
  N           New lead (when on /leads)
  T           New task (when on /tasks)
  Escape      Close modal / panel
  ?           Show shortcuts
```

---

## Global UI Patterns

### Empty states (show when filtered results = 0)
```tsx
// Each list/table needs an empty state:
<EmptyState
  icon={<Users />}
  title="No leads found"
  description="Try adjusting your filters or add a new lead."
  action={{ label: "Add Lead", onClick: openAddModal }}
/>
```

### Loading skeletons
```tsx
// Show while data "loads" on mount (300ms artificial delay)
// Use shadcn Skeleton component
// Dashboard: skeleton cards, skeleton chart placeholder
// Leads table: 5 skeleton rows
// Pipeline: skeleton cards in each column
```

### Toast notifications (shadcn)
```
Success (green):  "Lead added successfully"
Error (red):      "Please fill in all required fields"
Info (blue):      "Copied to clipboard"
Warning (amber):  "This feature requires a Pro plan"
```

### Breadcrumbs (inside nested views)
```
Dashboard > Leads > Chipo Mutale
Dashboard > Pipeline > Proposal Sent
```

---

## Responsive Behaviour

### Desktop (1280px+)
Full sidebar expanded, all columns visible.

### Tablet (768–1279px)
Sidebar collapsed to icon-only. Tables scroll horizontally. Pipeline: 3 columns visible, scroll for rest.

### Mobile (< 768px)
Sidebar hidden, hamburger opens as Sheet overlay. Tables become card lists. Pipeline: single column, horizontal scroll. Bottom nav bar: Dashboard / Leads / Tasks / Messages icons.

---

## Accessibility

- WCAG AA contrast on all text
- Keyboard navigation: Tab through all interactive elements
- Visible focus rings: `focus-visible:ring-2 focus-visible:ring-cf-blue`
- `prefers-reduced-motion`: disable animations
- All form inputs have associated `<label>`
- Modal focus trap (shadcn Dialog handles this)
- `aria-live="polite"` on toast region
- `role="status"` on loading states

---

## SEO + Metadata

```tsx
// app/layout.tsx
export const metadata = {
  title: 'ClientFlow CRM — Manage Leads. Grow Relationships. Close More Deals.',
  description: 'A modern CRM for sales teams, agencies, and growing businesses. Pipeline management, lead tracking, analytics, and AI insights.',
  openGraph: {
    title: 'ClientFlow CRM',
    description: 'The CRM built for teams that move fast.',
    url: 'https://clientflow.io',
  },
}
// Each page exports its own title
```

---

## File Structure

```
clientflow-crm/
├── app/
│   ├── layout.tsx              # root layout, theme script, fonts
│   ├── page.tsx                # landing page (/)
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── onboarding/page.tsx
│   ├── dashboard/page.tsx
│   ├── leads/page.tsx
│   ├── pipeline/page.tsx
│   ├── clients/page.tsx
│   ├── tasks/page.tsx
│   ├── calendar/page.tsx
│   ├── analytics/page.tsx
│   ├── messages/page.tsx
│   ├── settings/page.tsx
│   └── forgot-password/page.tsx
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── TopNav.tsx
│   │   ├── AppLayout.tsx       # wraps all app pages
│   │   └── MobileNav.tsx
│   ├── ui/                     # shadcn components
│   ├── dashboard/
│   │   ├── OverviewCard.tsx
│   │   ├── RevenueChart.tsx
│   │   ├── LeadSourceChart.tsx
│   │   ├── ActivityFeed.tsx
│   │   └── UpcomingTasks.tsx
│   ├── leads/
│   │   ├── LeadsTable.tsx
│   │   ├── AddLeadModal.tsx
│   │   └── LeadDetailSheet.tsx
│   ├── pipeline/
│   │   ├── KanbanBoard.tsx
│   │   ├── KanbanColumn.tsx
│   │   └── LeadCard.tsx
│   ├── shared/
│   │   ├── CommandPalette.tsx
│   │   ├── NotificationDropdown.tsx
│   │   ├── AIAssistantPanel.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── KeyboardShortcutsModal.tsx
│   │   └── QuickAddMenu.tsx
├── data/
│   ├── leads.ts
│   ├── clients.ts
│   ├── tasks.ts
│   ├── team.ts
│   ├── analytics.ts
│   ├── activity.ts
│   ├── messages.ts
│   └── notifications.ts
├── store/
│   └── useAppStore.ts          # Zustand store
├── types/
│   └── index.ts                # Lead, Client, Task, TeamMember types
├── utils/
│   └── helpers.ts              # formatCurrency (K), formatDate, etc.
├── public/
└── README.md
```

---

## utils/helpers.ts

```ts
export function formatCurrency(value: number): string {
  return `K${value.toLocaleString('en-ZM')}`
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-ZM', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

export function getPriorityColor(priority: string): string {
  return { High: 'text-red-600', Medium: 'text-amber-600', Low: 'text-green-600' }[priority] ?? ''
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    'New Lead':      'bg-gray-100 text-gray-700',
    'Contacted':     'bg-blue-100 text-blue-700',
    'Qualified':     'bg-purple-100 text-purple-700',
    'Proposal Sent': 'bg-amber-100 text-amber-700',
    'Negotiation':   'bg-orange-100 text-orange-700',
    'Closed Won':    'bg-green-100 text-green-700',
    'Closed Lost':   'bg-red-100 text-red-700',
  }
  return map[status] ?? 'bg-gray-100 text-gray-700'
}
```

---

## README.md

```md
# ClientFlow CRM — Portfolio Demo

A modern SaaS CRM platform built with Next.js 14, TypeScript, Tailwind CSS,
and shadcn/ui. Designed to demonstrate enterprise-level frontend engineering.

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn/ui ·
Recharts · @dnd-kit · cmdk · driver.js · Zustand · Lucide React

## Features
- 13 pages — fully responsive (desktop / tablet / mobile)
- Kanban pipeline with drag-and-drop (@dnd-kit)
- Command palette (Cmd+K) with live search
- AI Assistant panel with smart insights mockup
- Animated dashboard charts (Recharts)
- Driver.js onboarding tour (first login)
- Loading skeletons + empty states
- Dark/light mode (localStorage-persisted, no flash)
- Full CRUD for leads and tasks (Zustand)
- Keyboard shortcuts panel (? key)
- Zambia-localised (K Kwacha, +260, Lusaka businesses)

## Demo credentials
Email: demo@clientflow.io
Password: demo1234

## White-label ready
All mock data lives in /data/*.ts
All currency formatting via utils/helpers.ts formatCurrency()
Rebrand by editing /data/ files and tailwind.config.ts accent color.

## Deploy
Push to GitHub → import to Vercel → live in 60 seconds.
```

---

## Final Checklist for Codex

### Setup
- [ ] Install all dependencies before writing any component
- [ ] Configure tailwind.config.ts with full cf color system
- [ ] Install + configure all shadcn/ui components listed above
- [ ] Create all /data/*.ts files before any page
- [ ] Create Zustand store before any page
- [ ] Create all TypeScript types in /types/index.ts

### Auth pages
- [ ] Login: demo account pre-fill button, validation, redirect
- [ ] Signup: all fields, validation, redirect to onboarding
- [ ] Onboarding: 3-step wizard, sessionStorage gate, progress bar
- [ ] Forgot password: static page, email input, toast confirmation

### App shell
- [ ] Sidebar: collapse to icon-only, active state, bottom user section
- [ ] Top nav: search (opens palette), bell (notification dropdown), quick-add, avatar dropdown
- [ ] Command palette (Cmd+K): cmdk, navigation + actions + lead search
- [ ] Keyboard shortcuts modal (? key)
- [ ] Notification dropdown: unread badge, mark all read, click to navigate
- [ ] Quick-add menu: Add Lead / Add Task / Log Call
- [ ] Mobile bottom nav (< 768px)
- [ ] Dark mode: localStorage persistence, no flash, toggle in top nav + settings

### Pages
- [ ] Landing page: all 8 sections, pricing toggle, Zambian testimonials
- [ ] Dashboard: 4 overview cards with sparklines + trends, 2 charts, activity feed, tasks
- [ ] Dashboard: Driver.js tour on first login (sessionStorage gate)
- [ ] Dashboard: loading skeletons (300ms artificial delay on mount)
- [ ] Leads: table with search/filter/sort, show/hide columns, add/edit/delete, detail sheet
- [ ] Pipeline: 7 columns, @dnd-kit drag-drop, value totals, confetti on Closed Won
- [ ] Clients: card grid, search/filter, detail slide-over
- [ ] Tasks: list + board views, drag-drop board, overdue highlighting, add/edit/delete
- [ ] Calendar: custom CSS grid, month/week/day views, event modal, add event
- [ ] Analytics: 4 KPI cards, 6 charts, revenue forecasting section
- [ ] Messages: two-column, thread view, reply input (Zustand), notification dropdown
- [ ] Settings: 5 tabs all functional (profile save, team list, billing mockup, notification toggles, appearance)

### AI Assistant
- [ ] Panel opens from lead detail sheet + pipeline card
- [ ] Static insights for selected lead
- [ ] 3 suggested action buttons
- [ ] Ask input → typing indicator → canned keyword response

### Data + state
- [ ] All CRUD operations persist in Zustand during session
- [ ] All K currency formatted via formatCurrency()
- [ ] All dates formatted via formatDate()
- [ ] All status badges use getStatusColor()

### Polish
- [ ] Empty states on all list/table/board views
- [ ] Loading skeletons on dashboard and leads table
- [ ] Toast notifications on all form submissions
- [ ] Breadcrumbs on nested views
- [ ] Confetti on pipeline Closed Won drop
- [ ] Fully responsive: desktop / tablet / mobile
- [ ] WCAG AA contrast, keyboard nav, focus rings
- [ ] No console errors on any page
- [ ] Lighthouse 90+ Performance / SEO / Accessibility
- [ ] README.md complete with demo credentials
