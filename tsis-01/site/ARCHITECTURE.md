# Architecture summary

The portfolio is a client-rendered React interface with a build-time static HTML layer.

`src/content.ts` is the single source for the three locale dictionaries, profile data, skills, and project records. `src/App.tsx` reads the locale and page from the URL, updates the document language/title/description, and uses browser history for page-to-page navigation without requiring a server. The pages share one header, language switcher, footer, and visual vocabulary while keeping Home, About, Projects, and Contact as separate page views.

The Projects page keeps filtering in browser memory. It normalizes the search input, filters by translated project title and technology, shows localized counts, and gives an explicit no-match state. The current collection contains three supplied projects with stable IDs, translated descriptions, technology labels, and detail anchors.

The `scripts/prerender.mjs` step runs after Vite. It creates locale-prefixed directories, writes localized `<html lang>`, title, description, navigation, and essential page copy into each `index.html`, and leaves the bundled JavaScript available to enhance the same page in the browser. The result is a static site suitable for an HTTPS shared host.
