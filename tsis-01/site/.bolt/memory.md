# Project memory

## Product intent & audience

- Multilingual (kk/ru/en) personal portfolio for a university individual assignment; four approved pages: Home, About, Projects, Contact — sitemap fixed by report.md Sections 2–4.
- Requirements traceability matters: FR-01–FR-11, NFR-01–NFR-07, US-01–US-06, AC-01–AC-06 identifiers must be preserved.
- Deployed as pure static files on a free InfinityFree subdomain over HTTPS; no backend, no database, no auth, no analytics/tracking at runtime.
- Audience: the site owner (student) plus assignment evaluators; also potential employers/contacts via professional links.

## Brand personality & voice

- Professional, distinctive, not cookie-cutter; tone refined by localization quality rather than decoration.
- No invented content: names, institutions, projects, awards, grades, contacts only from owner-supplied material.
- Privacy-honest: short accurate privacy statement; never publish student ID, address, phone, grades, transcripts.
- Translations flagged as pending owner review until explicitly approved (English is source locale).

## Visual design & UX direction

- Dark graphite background for Home and Contact; light backgrounds for About and Projects; single blue accent site-wide.
- Wireframes define structure only; styling must go beyond grayscale (typography, spacing, interaction states, consistent components).
- Home hero (desktop): large intro left, real project preview right, with "View projects" and "Contact" actions.
- Spacious project cards with readable descriptions and technology labels; single-column mobile layout; always-visible language switcher; accessible navigation.
- Responsive checkpoints: 320 / 375 / 768 / 1440 px, no horizontal scrolling.
- Accessibility: semantic HTML, logical headings, keyboard-operable controls, visible focus, accessible names, alt text; respect `prefers-reduced-motion`; sections reachable within three interactions.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite with a build-time prerendering step; output in `dist/` for InfinityFree `htdocs` upload; Node only for local dev/build.
- Locale-prefixed static routes per language/page (e.g. `/kk/projects/`), each a standalone `index.html`; usable root `index.html`.
- Prerendered HTML must contain essential content; FR-10/AC-06 require projects, technologies, and detail links usable with JavaScript disabled; filtering controls only rendered when JS can run them.
- Browser-side filtering by technology and title: accessible labels, reset control, localized results count and empty-results message (distinct from "no projects added" state); input treated as text, whitespace normalized.
- Translations stored separately from UI components; UTF-8, correct `html lang`, localized title/description/meta per document; language switch preserves current page and selected project via stable project IDs.
- Project records and translation resources live in source; icons via lucide-react; `@/` path alias; no extra UI/icon/theme packages unless necessary (per `.bolt/prompt`).
- Kazakh glyphs (ә ғ қ ң ө ұ ү һ і) need verification; mark translations as needing owner review.
- Deliverables: source + lockfile, build/preview commands, README, AGENTS.md, architectural summary, factual verification summary (only record checks actually performed; Lighthouse Perf ≥80 as target, not claim). No fabricated user-testing/AI-review/deployment evidence.
- Owner profile (approved, verbatim facts): Khudaibergen Yerassyl, 19, 3rd-year CS student at KBTU (B2 English); Backend Developer | AI & LLM Engineering. Python/FastAPI, also Go and Django; interests: scalable backend architectures and AI-powered integrations.
- Skills: Backend — Python, FastAPI, Go, Django, REST APIs; AI & LLM — local LLM deployment, AI pipelines, RAG, LLM integration; Databases — SQL, PostgreSQL, Redis; Infrastructure — Docker, Nginx, Celery, async task processing.
- Tagline: building reliable, high-performance systems combining modern backend tech with AI. Hobbies (About, optional): reading, mangas, basketball, series/cinema.
- Contacts approved: LinkedIn `https://www.linkedin.com/in/yerassyl-khudaibergen-4748b3360/` (strip tracking params), GitHub `https://github.com/Yerassy11`.
- Approved projects (owner-supplied): 1) Online store — FastAPI, React, Celery, Redis, PostgreSQL, RAG; 2) Music listening platform Shumaq — Angular, Django REST Framework; 3) Movie-watching platform with built-in ML models — FastAPI + React architecture. Project cards no longer an empty state; prerendered HTML on all locales contains the three projects; build, TypeScript, and code-quality checks passed.

## Open questions & assumptions

- Need descriptions/details beyond owner-provided tech stacks if project detail pages require more depth; stable project IDs assigned by us — confirm owner approval of naming.
- Kazakh/Russian translations of all new project content still pending owner review.
- Whether report.md/wireframes will be re-supplied (not found in starter); traceability IDs kept per prior context.
- Licences of reused fonts/assets pending once final assets are chosen.
- Confirm whether hobbies should appear on About page or be omitted for a strictly professional tone.