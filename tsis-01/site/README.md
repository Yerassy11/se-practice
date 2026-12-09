# Khudaibergen Yerassyl — Portfolio

A multilingual static portfolio for Khudaibergen Yerassyl, a Backend Developer focused on Python, FastAPI, and AI & LLM engineering.

## Local commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run typecheck
npm run lint
```

`npm run build` creates the Vite bundle in `dist/`, then runs the local prerendering step. The prerenderer creates standalone `index.html` files for every supported route:

- `/kk/`, `/kk/about/`, `/kk/projects/`, `/kk/contact/`
- `/ru/`, `/ru/about/`, `/ru/projects/`, `/ru/contact/`
- `/en/`, `/en/about/`, `/en/projects/`, `/en/contact/`

The root `dist/index.html` remains a usable English home page. Upload the contents of `dist/` to the hosting account's `htdocs` directory. The site does not need a Node.js process, database, authentication, backend, analytics, or runtime API.

## Architecture

- `src/content.ts` stores profile data, translations, skills, and the approved-project collection separately from the interface.
- `src/App.tsx` provides the four-page experience with locale-prefixed navigation, accessible controls, responsive navigation, and browser-side project filtering when project records exist.
- `src/index.css` contains the visual system, responsive layouts, focus states, hover states, and reduced-motion support.
- `scripts/prerender.mjs` copies the built shell into each locale/page directory and inserts localized essential content, page titles, descriptions, and navigation links. This keeps the key portfolio content available with JavaScript disabled.

## Content status

The current project collection contains the three supplied records: an online store with FastAPI, React, Celery, Redis, PostgreSQL, and RAG; the Shumaq music platform with Angular and Django REST Framework; and a movie platform with integrated ML models using FastAPI and React. No project images were supplied, so the cards use a text-first presentation.

Translations are complete working drafts and are visibly marked as pending owner review.

## Deployment notes

InfinityFree can host the generated static files. Upload the contents of `dist/` rather than the project source. Because each locale/page has its own `index.html`, direct visits and reloads do not require server-side route rewriting.

## Licences

The app uses React, React DOM, Vite, TypeScript, Tailwind CSS, PostCSS, Autoprefixer, ESLint, and Lucide React. Their licence notices are provided by the installed packages. No external font, photo, analytics, tracking script, or content API is used.
