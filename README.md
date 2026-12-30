# InternConnect

**Live demo:** https://GiridharBM.github.io/PDDS/

**Problem:** young people struggle to find internships — job boards offer
endless scrolling with no signal about where a student can actually win.

**Solution:** InternConnect stamps every internship with a transparent
0–100 match score computed from the student's skills, interests,
experience level and location/mode preferences, then guides them from
discovery → apply → track → close skill gaps.

## Demo

[![InternConnect ranking internships by match score for an invented student](docs/media/demo.gif)](https://portfolio-nine-sepia-69.vercel.app/work/internconnect)

An invented student fills in a short profile, sees 16 internships ranked by match score, opens the top one to see why it scored 90, and adds the missing skill to a learning list.

*All listings are fictional. The score is a fixed formula, not AI.*

[Watch the full-quality video and read the case study](https://portfolio-nine-sepia-69.vercel.app/work/internconnect)

## Core features

- Landing with profile-aware calls to action
- Student onboarding with chip-based skills/interests and inline validation
- Internship discovery with search, filters (category, mode, location,
  stipend) and sorting (match, deadline, stipend)
- Internship detail with match breakdown, missing-skill gaps, save + apply
- Dashboard with profile readiness, live stats, top matches, skill gaps
  and a persisted learning list that links each skill to a free resource
- Application tracker with status workflow and withdraw
- All state persisted in localStorage; demo reset in the footer

## Technology stack

React 19 + TypeScript + Vite, react-router-dom, Tailwind CSS v4
(CSS-first `@theme`), lucide-react. No backend, no database, no auth,
no AI APIs. Fonts: Space Grotesk (display), Work Sans (body),
JetBrains Mono (data).

## How to run

```bash
npm install
npm run dev      # development server
npm run build    # type-check + production build
npx tsx scripts/verify-p1.ts  # foundation checks
```

See `DEMO.md` for a 2-minute demonstration script.

## Architecture summary

```
src/types.ts          # StudentProfile, Internship, Application, MatchResult
src/data/seed.ts      # 16 fictional demo internships (deadlines Nov 2026–Jan 2027)
src/lib/match.ts      # deterministic matching engine (pure functions)
src/lib/storage.ts    # versioned localStorage with safe fallbacks
src/lib/format.ts     # display helpers (currency, dates, labels)
src/state/            # AppContext provider + usePersistentState hook
src/components/      # Navbar, MatchStamp, InternshipRow, Filters, Toast, …
src/pages/            # Landing, Onboarding, Discover, Detail, Dashboard, Applications
```

Derived data (`scoredInternships`, readiness, gaps) is memoized from
profile + seed and never persisted. Match scores are never stored inside
applications — they recompute when the profile changes.

## Matching algorithm

Deterministic and explainable, in `src/lib/match.ts`:

```
total = 50·skill + 25·interest + 15·experience + 10·location  → 0–100
```

- **Skill:** normalized overlap `|student ∩ job| / |job|` (aliases:
  `js→javascript`, `reactjs→react`, `ml→machine learning`, …)
- **Interest:** 1.0 direct category hit, 0.3 related (explicit map), else 0
- **Experience:** exact 1.0, one level apart 0.6, two levels 0.2
- **Location:** mode hit 0.6 + location hit 0.4 (remote-aware)

No profile → neutral 50 ("no signal yet"), never a fake precise score.

## Demo data note

All 16 internship listings feature fictional companies and are labelled
in the UI as demo listings for prototype evaluation. They do not imply
live hiring.
