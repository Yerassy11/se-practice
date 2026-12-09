# Project guide

## Scope

This is a static React + TypeScript + Vite portfolio for Khudaibergen Yerassyl. The approved sitemap is Home, About, Projects, and Contact in Kazakh (`kk`), Russian (`ru`), and English (`en`).

## Commands

- `npm install` installs dependencies.
- `npm run dev` starts local development.
- `npm run build` creates the Vite bundle and prerenders localized routes into `dist/`.
- `npm run preview` previews the generated static bundle.
- `npm run typecheck` checks TypeScript.
- `npm run lint` checks code style and hooks.

## Conventions

- Keep content and translations in `src/content.ts`; do not place long copy directly in page markup.
- Use `@/` for imports from `src/`.
- Use Lucide React icons rather than hand-drawn icon SVGs.
- Preserve semantic headings, visible focus styles, keyboard controls, readable contrast, and reduced-motion behavior.
- Do not add personal information that the owner has not supplied.
- Do not add a database, authentication, analytics, tracking, payments, external content API, or server runtime.
- Keep locale routes and stable project IDs intact.

## Acceptance checklist

- All four pages are reachable in all three locales.
- Navigation and language switching preserve the current page.
- Project content is static in generated HTML and remains readable without JavaScript.
- Project filtering is only rendered when it can operate in the browser.
- Layouts work at 320, 375, 768, and 1440px without horizontal scrolling.
- Interactive elements have accessible names and visible keyboard focus.
- Kazakh translations include the required characters where applicable and remain marked for owner review.
- `dist/` is upload-ready for static hosting.
