# STORY ROOM — Phase 1 Audit & Baseline Report

## 1. Architecture & Data Audit
- **Backend**: `server.py` (Python 3.12 `ThreadingHTTPServer` + `SimpleHTTPRequestHandler`, `ShowcaseServer` with `daemon_threads=True`, `no-store` cache headers for `.html/.js/.css`, `/api/state` GET, `/api/action` POST).
- **Database**: `data/storyroom.sqlite` storing single-row JSON workspace (`workspace(id=1, state TEXT)`).
  - Recoverable backup created at `data/backups/storyroom.phase1-baseline.sqlite`.
  - Git checkpoint created on `master` (`Phase 1 baseline checkpoint before restructuring`).
- **Frontend**: Vanilla ES Modules (`public/index.html`, `public/styles.css`, `public/catalog.js`, `public/js/state.js`, `public/js/ui.js`, `public/js/app.js`, `public/js/features.js`, `public/js/pages/*.js`) with 34 local WebP photography assets in `public/assets/`.

## 2. Module Status Inventory
| Module | Current State | Notes |
| --- | --- | --- |
| **Six Creative Divisions** | Working | 24 Frames, Media, Studios, Events, Design, Digital; `craftDivisions` normalizes shared crafts (e.g. `Choreography`). |
| **Explore / Talent Discovery** | Working (Sample Data) | Filterable fictional sample talent; no real user accounts yet (Phase 2–3). |
| **Creative Passport** | Working (Sample + Local Profile) | Editable local demo profile (`db.profiles[actor]`); sample talent profiles are illustrative. |
| **Communities & Live Chat** | Working (Local SQLite) | Join/leave, posts, replies, likes, bookmarks, reports, 2.5s polling chat. |
| **Story Board (Opportunities)** | Working (Local SQLite) | Filters workspace projects & collaboration/casting posts. |
| **Create Your Story & Build Your Crew** | Working (Local SQLite) | 6-step wizard, role offers, status transitions, server-enforced budget validation, milestones, proposed credits. |
| **Resource Hub & Calendar** | Working (Demo-only) | Resource requests (`Request only · not booked`) and calendar events persisted in SQLite. |
| **Story Pay** | Working (Planning-only) | Budget breakdown & committed fees; real payments disabled. |
| **Quick Hire & Story Planner** | Planned (Phase 4) | Gated behind `FEATURES.quickHire` / `FEATURES.storyPlanner` in `public/js/features.js`. |
| **Supabase Auth & Normalized DB** | Planned (Phase 2) | Reference SQL in `supabase/reference-foundation.sql` not yet wired. |

## 3. Phased Roadmap
- **Phase 1 (Current)**: Audit, Git & SQLite backup, fix baseline errors, normalize craft taxonomy, add feature flags, 5-pillar navigation, and 4 homepage onboarding journeys.
- **Phase 2**: Supabase Auth & normalized PostgreSQL schema + RLS migrations.
- **Phase 3**: Migrate profiles, talent discovery, and communities.
- **Phase 4**: Implement Quick Hire, Story Planner, and opportunity applications.
- **Phase 5**: Crew cancellations, replacements, organizations, agreements, and trust workflows.
- **Phase 6**: Security testing, performance optimization, browser E2E, and pilot deployment.
