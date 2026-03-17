# Content Inputs — Neal to Fill In

The site ships with placeholder content. Replace each item below and redeploy.

---

## P0 — Required Before Launch

### 1. Hero Headline
**File:** `frontend/components/sections/Hero.tsx` → `const HEADLINE`
**Current:** `"Engineering instincts. AI frontier."`
**Replace with:** Your thesis in 3–6 words. No employer name.

### 2. Hero Sub-line
**File:** `frontend/components/sections/Hero.tsx` → `const SUBLINE`
**Current:** `"Builder, systems thinker, and technical communicator at the frontier of applied AI."`
**Replace with:** 1 sentence. What lens do you see the world through?

### 3. Bio Copy
**File:** `frontend/components/sections/About.tsx` → `const BIO`
**Current:** Placeholder paragraph about engineering background and AI systems.
**Replace with:** 3–4 sentences, first-person, no employer name.

### 4. What I Do Cards
**File:** `frontend/components/sections/WhatIDo.tsx` → `const CARDS`
**Current:** 3 placeholder cards with titles and body copy.
**Replace with:** Your own framing of what you do. Keep it outcome-focused.

### 5. Projects List
**File:** `frontend/data/projects.json`
**Current:** 1 seed entry — OpenClaw Workspace.
**Replace with / add:** Real projects. Structure:
```json
{
  "name": "Project Name",
  "description": "One line description.",
  "stack": ["Python", "Next.js"],
  "github": "https://github.com/...",
  "demo": null,
  "status": "live"
}
```
Status options: `"live"`, `"wip"`, `"archived"`

---

## P1 — Fill In Soon After Launch

### 6. Timeline Milestones
**File:** `frontend/components/sections/About.tsx` → `const TIMELINE`
**Current:** `2018 → Engineering foundations`, `2021 → AI/ML space`, `2023 → Pre-sales`, `Now → Building`
**Replace with:** Real years and milestone labels.

### 7. "Currently" Widget
**Live update via API (no redeploy needed):**
```bash
curl -X PUT https://nealdes.ai/api/content/currently \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reading": "Your current book",
    "building": "What you're building",
    "thinking": "What you're thinking about"
  }'
```
**Fallback file:** `frontend/data/currently.json` (used if API is unavailable)

### 8. LinkedIn URL
**Files:**
- `frontend/components/layout/SideRail.tsx` — social link in rail
- `frontend/components/layout/Footer.tsx` — footer link
**Current:** `https://linkedin.com/in/nealdesai` (placeholder)
**Replace with:** Your real LinkedIn URL.

### 9. GitHub URL
**Files:**
- `frontend/components/layout/SideRail.tsx`
- `frontend/components/layout/Footer.tsx`
**Current:** `https://github.com/nbdinsights`
**Confirm or update:** This is already set to your GitHub org.

---

## Optional — Can Update Anytime

### 10. Insights / Thinking Takes
**Files:** `frontend/data/insights/take-001.md` through `take-004.md`
**Current:** 4 pre-written takes on agentic systems, fine-tuning, alignment, and evals.
**To add a new take:** Create `take-005.md` with frontmatter:
```markdown
---
title: "Your title"
tag: "Tag name"
date: "2026-04"
---

Body text here.
```

### 11. OG Image / Social Preview
Add a static PNG at `frontend/public/og.png` (1200×630) and update `frontend/app/layout.tsx` to reference it.

### 12. Contact Email
**File:** `backend/routers/contact.py` → `"to": ["briefings@nealdes.ai"]`
Update if your preferred contact email differs.
