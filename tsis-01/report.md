# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | free E-Site |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | Astra-6 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | React, TypeScript, Vite, CSS with Tailwind tooling, Lucide React and static HTML generation. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree, https://yerassyl-portfolio.freehosting.dev/ |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Potential recruiters and colleagues, students looking for collaborators, and KBTU instructors reviewing the portfolio. |
| User goals | Understand the owner's background, evaluate a concrete example of their work, and find a professional contact channel. Visitors should be able to do this on a phone and in their preferred language. |
| Scope | Four public pages cover Home, About, Projects and Contact. The static release includes the verified project catalogue and all three language versions. |
| Constraints | Individual project using free tools and free AI tokens. Publish the frontend on a free InfinityFree subdomain over HTTPS by 11 December 2026 at 23:59 Almaty time. Keep the released source under 25 MB. Use only accurate content and assets cleared for publication. |
| Risks | Incomplete uploads can break direct links or images. Open each published route directly and verify assets over HTTPS. Compare translations and project claims with the owner's approved records. Review images and links for private details and request HTTPS early. |
| Exclusions | Visitor accounts, private portfolios, uploads, an admin panel and storage of visitor messages are outside scope. Contact uses a public professional link. |

### 2.2 Requirements

These requirements form the pre-development baseline. All quality targets await verification.

| ID | Functional requirement |
| --- | --- |
| FR-01 | Display a multilingual landing page introducing the website owner. |
| FR-02 | Display education information, including university, major and previous school. |
| FR-03 | Present real academic projects and their technologies. |
| FR-04 | Show verified skills, completed subjects and relevant achievements. |
| FR-05 | Present interests, hobbies and future career or study goals. |
| FR-06 | Allow switching between Kazakh, Russian and English on every page while preserving the current section. |
| FR-07 | Provide navigation between Home, About, Projects and Contact. |
| FR-08 | Provide a safe professional contact method without publishing private identifiers. |
| FR-09 | Display a privacy statement explaining what information is public. |
| FR-10 | Include verified project descriptions and technologies in the released HTML for each language so visitors can browse them with JavaScript disabled. |
| FR-11 | Allow visitors to filter projects by title or technology. Show localized feedback for no matches and let the visitor clear the filter. |

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | All four pages must remain usable at 320, 375, 768 and 1440 px viewport widths without horizontal scrolling. |
| NFR-02 | Usability | From any main page, a visitor must be able to reach each other main page within three interactions. |
| NFR-03 | Accessibility | Every interactive control must be operable by keyboard and have an accessible name. Informative images must have meaningful alternative text and decorative images an empty alt attribute. |
| NFR-04 | Privacy | Published pages, assets and project records must contain no student ID, home address, personal phone number, grades or private documents. |
| NFR-05 | Security | Serve pages and site assets over HTTPS, keep credentials out of Git and validate filter input as plain text. |
| NFR-06 | Performance | Target a Lighthouse Performance score of at least 80 for the deployed homepage. Record the tested URL, date, Lighthouse version, device profile and throttling settings alongside the result. |
| NFR-07 | Maintainability | Keep one translation resource per language and separate project records from UI components. Updating a description must require no component change. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to learn about the website owner so that I can understand their background. |
| US-02 | As a visitor, I want to view projects so that I can evaluate technical skills. |
| US-03 | As an international visitor, I want to change languages so that I can read the content in my preferred language. |
| US-04 | As a visitor, I want a professional contact method so that I can communicate without sharing unnecessary personal information. |
| US-05 | As a mobile visitor, I want a responsive layout so that I can navigate without horizontal scrolling. |
| US-06 | As a visitor, I want to read project details even when scripts are disabled so that I can still evaluate the work. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | Home is open | I open About | I can read the owner's university, major, previous school and background in the active language. |
| AC-02 | US-02 | Projects is open | I select a project | Its description and technologies match the owner's verified project record. |
| AC-03 | US-03 | Any main page is open | I select another supported language | The same page opens with its content, controls and metadata in the selected language. |
| AC-04 | US-04 | Contact is open | I follow its professional contact link | The destination matches the public contact listed in the content inventory, and the site exposes no private phone number or address. |
| AC-05 | US-05 | The viewport is 320 or 375 px wide | I visit each main page | Essential text is readable, controls are reachable and the page requires no horizontal scrolling. |
| AC-06 | US-06 | JavaScript is disabled | I open the published Projects URL in each supported language | The verified descriptions and technologies appear in the requested language and project detail links work. |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Profile, education, subjects, achievements and interests | US-01, FR-01, FR-02, FR-04, FR-05 | must | 1 | Planned |
| Navigation and responsive layout | US-03, US-05, FR-06, FR-07, NFR-01, NFR-02 | must | 1 | Planned |
| Three-language content and language switch | US-03, FR-06, NFR-07 | must | 1 | Planned |
| Static Projects pages, localized details and direct links | US-02, US-06, FR-03, FR-10 | must | 2 | Planned |
| Professional contact and privacy statement | US-04, FR-08, FR-09 | must | 2 | Planned |
| Project filter and input feedback | US-02, FR-11, NFR-05 | should | 2 | Planned |
| Accessibility and quality verification | NFR-01, NFR-02, NFR-03, NFR-04, NFR-05, NFR-06, NFR-07 | must | 2 | Planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

This is the planned inventory. In the language columns, `planned` means the translation is pending and `yes` will mean it exists. A shared visual without embedded text is marked `n/a`; its caption and alternative text are tracked separately.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home — introduction, public display name and links to Projects and Contact | planned | planned | planned | Owner's chosen name and original introduction | Publish after the owner approves the wording and name. |
| About — university, major and School No. 114 | planned | planned | planned | Owner's education history, described in their own words | Verify accuracy and clear each detail for public display. |
| About — completed subjects, skills and achievements | planned | planned | planned | Owner's coursework and verified examples | Use original summaries; keep grade records and certificates offline. |
| About — interests, hobbies and future goals | planned | planned | planned | Owner's personal account | Owner chooses the details and reviews all translations. |
| Projects — titles, descriptions, individual contributions, technologies and outcomes | planned | planned | planned | Owner's project notes; identify collaborators' contributions where applicable | Generate localized pages from approved records. Obtain permission before naming anyone else. |
| Projects — filter label, instructions, results, empty state, reset and input feedback | planned | planned | planned | Original interface copy maintained by the owner | Owner reviews meaning and terminology in each language. |
| Contact — invitation, professional link label and privacy statement | planned | planned | planned | Owner's original text and chosen public GitHub profile | Owner approves the destination and checks the statement against the deployed site. |
| Shared text — navigation, language switch, buttons, page titles and metadata | planned | planned | planned | Owner's site copy and reviewed translations | Use original wording across all four pages. |
| Home and Projects — preview images | n/a | n/a | n/a | Planned text-free images of the owner's work; exact files pending selection | Use owner-created imagery. For each reused element, record its creator, source, licence and required credit before use. |
| Image captions and informative alt text | planned | planned | planned | Owner's description of each selected image | Write and review original descriptions for each language. |
| Icons — navigation or external-link indicators | n/a | n/a | n/a | Planned original, text-free SVG icons by the owner | No third-party icon set selected. Record the specific licence and attribution if a set is adopted. |
| External URLs — project repository or demo, professional GitHub profile | n/a | n/a | n/a | Owner selects each URL; destination content belongs to its respective authors | Link to approved public destinations. Reuse of a linked image, logo or text requires its own licence or permission record. |
| External project link labels | planned | planned | planned | Original labels written for each project by the owner | Verify that each translated label identifies its destination. |

### 3.2 Personal details

These are release decisions. Public entries are eligible for publication once the owner confirms them. Private records stay offline because the planned site has no authenticated area. Omitted fields are excluded from the project.

| Detail | Decision | Why |
| --- | --- | --- |
| Public display name | public | Publish only the name the owner chooses and approves. |
| University and major | public | Give academic context after the owner verifies both facts. |
| Previous school | public | School No. 114, supplied and approved for publication by the owner. |
| Skills, subjects and achievements | public | Include only verified summaries cleared for publication. |
| Interests, hobbies and future goals | public | Limit the biography to details the owner chooses to share. |
| Verified project descriptions and links | public | Demonstrate the owner's contribution using approved, publicly shareable work. |
| Student ID | omitted | Exclude from URLs, page text, screenshots and project data. |
| Home address | private | Keep offline; visitors can use the professional contact link. |
| Personal phone number | omitted | The professional profile provides a contact route. |
| Grades and transcripts | private | Keep academic records offline, including scans and screenshots. |
| Professional GitHub link | public | Publish only the profile the owner confirms for professional contact. |

### 3.3 Privacy and ethical risks

Controls below are planned for implementation and release review.

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A screenshot, project record or linked repository could reveal a student ID, grade or another person's name. | Inspect images, metadata, links and the published project catalogue against §3.2. Crop private details and obtain consent for identifiable third parties. |
| Copyright | A project preview could contain a photograph or icon whose licence excludes republication. | Check the original source for each reused asset, record the rights holder and licence, and give the required credit. Replace assets with unclear rights. |
| False claims | An AI draft could invent an achievement or credit the owner with a teammate's work. | Compare each claim with coursework or project history and describe the owner's specific contribution in all three versions. |
| Bias in generated text (AI-generated bias) | A translation could introduce a gender assumption or change the meaning of an education or career description. | Compare kk, ru and en against the owner's intended meaning and revise stereotyped or misleading wording before release. |
| Account security | A leaked hosting credential could let someone replace the public portfolio. | Use unique passwords, enable two-factor authentication where supported, and check commits and screenshots for credentials before sharing. |

### 3.4 Contact method

The site links to the owner-approved GitHub and LinkedIn profiles for professional contact. Visitors can choose a platform without entering personal information into this portfolio. No phone number or home address is published.

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Personal Portfolio
├── Home
│   ├── Introduction
│   └── Featured Projects
├── About
│   ├── Education
│   ├── Skills and Subjects
│   ├── Interests and Hobbies
│   └── Future Goals
├── Projects
│   ├── Project Cards
│   ├── Technology Filters
│   └── Project Details
└── Contact
    ├── Professional Links
    └── Privacy Statement
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | [wireframe-desktop.png](design/wireframe-desktop.png) |
| Mobile | [wireframe-mobile.png](design/wireframe-mobile.png) |

The wireframes show Home at two widths. A featured card leads to its project details in Projects. Visitors can also open Projects from the header to browse or filter all cards. About groups the owner's academic background and personal goals. Contact contains the professional links and the privacy statement, which is also reachable from the footer.

All four pages share the header, navigation, footer and KK / RU / EN switch. On mobile the navigation collapses into a labelled menu and the language switch remains visible. Switching language preserves the current page and any selected project.

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | Sequence | [portfolio-sequence.puml](design/portfolio-sequence.puml) |
| Structure | Component | [portfolio-components.puml](design/portfolio-components.puml) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Use React components at build time to generate semantic HTML for Home, About, Projects and Contact. Enhance the Projects filter in the browser. |
| Navigation | Publish a directory with an index.html for each page and locale. Use ordinary links and stable project anchors so direct visits and reloads work. |
| Language switching | Link to the same page under /kk/, /ru/ or /en/. Use the same project identifiers across languages and retain the selected detail anchor. Each generated document declares its language, UTF-8 and localized metadata. |
| Storage | Keep approved project records and dictionaries in Git. Generate the site locally and upload the contents of the static build to htdocs on the free InfinityFree subdomain. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Build locally with React and Vite. Add a build step that renders each page to HTML before upload. | Render React on a server for each request. | InfinityFree can serve the resulting HTML, CSS and JavaScript files directly. Project descriptions are readable with scripts disabled (FR-10). Filtering runs in the visitor's browser, and publishing a content update requires a rebuild. |
| 2 | Give each page a URL per language, such as /kk/projects/ and /ru/projects/, generated from shared components and translation files. | Keep one URL and replace the text in the browser when the visitor selects a language. | A shared link opens the intended language directly, with the correct title and page language even before scripts load. Four pages in three languages produce twelve routes to check, including links to the same project after a language switch (AC-03). |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| React 19.3.1 | Installed dependency in site/package.json for the planned UI components. | MIT — node_modules/react/LICENSE |
| React DOM 19.3.1 | Installed dependency for React rendering, including the planned build-time HTML generation. | MIT — node_modules/react-dom/LICENSE |
| Vite 8.4.2 | Installed development dependency for the local development and production build tooling. | MIT — node_modules/vite/LICENSE.md |

Versions are pinned in package.json and package-lock.json. Installation was verified with npm ls --depth=0. Licences were checked in the installed packages. UI implementation and build configuration are pending. Preserve the applicable copyright and licence notices when distributing the release.

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 99ea9f6


The exact initial prompt:

```text
My name is Khudaibergen Yerassyl,19 years old.  Backend Developer | AI & LLM Engineering
I'm a Backend Developer specializing in Python and FastAPI, with additional experience in Go and Django. My interests lie in building scalable backend architectures and integrating AI-powered solutions into modern applications.
Technical expertise:
Backend: Python, FastAPI, Go, Django, REST APIs.
AI & LLM: Local LLM deployment, AI pipelines, RAG systems and LLM integration.
Databases: SQL, PostgreSQL, Redis.
Infrastructure: Docker, Nginx, Celery, asynchronous task processing.
I'm passionate about building reliable, high-performance systems, combining modern backend technologies with the capabilities of artificial intelligence.  Now i'm 3-rd year student in CS major at KBTU university(B2 English).Hobbies:reading books,mangas,play basketball,serials/cinema.Contacts: Linkedin-https://www.linkedin.com/in/yerassyl-khudaibergen-4748b3360/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BO8XZ4LQUQF2rJWB7wYTaZQ%3D%3D,github:https://github.com/Yerassy11
```

### 5.2 Clean-up of the generated code

The original Bolt output is preserved in commit 99ea9f6. Cleanup follows that snapshot.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | ESLint and TypeScript checks passed after dependency cleanup. A complete manual review is pending. |
| Placeholder text | Searched src/ and scripts/ for Lorem ipsum, John Doe and TODO. None matched. Input placeholder attributes and empty-state messages are functional interface text. |
| Fabricated claims | Compared src/content.ts with the two prompts supplied by the owner. Name, education, skills, hobbies, contact URLs and project technology lists are supported. Almaty location and the exact roles of Celery and Redis in the store require confirmation. Project evidence and translations still require review. |
| Exposed secrets | A dedicated scan of source and Git history is pending. |
| Unnecessary packages | Removed @supabase/supabase-js from package.json and package-lock.json after confirming no references in src/ or scripts/. |

After removal, npm run typecheck, npm run lint and npm run build all passed. The build reported localized static routes for kk, ru and en. Browser, accessibility, translation and public-hosting checks remain pending.

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home navigation | navigation | Басты бет | Главная | Home |
| About navigation | navigation | Мен туралы | Обо мне | About |
| Projects navigation | navigation | Жобалар | Проекты | Projects |
| Contact navigation | navigation | Байланыс | Контакты | Contact |
| Project action | button | Жобаларды көру | Смотреть проекты | View projects |
| Filter reset | button | Сүзгілерді тазалау | Сбросить фильтры | Reset filters |
| Empty search feedback | validation | Сұранысқа сай жоба табылмады. | Проекты по запросу не найдены. | No projects match your search. |
| Contact title | metadata | Байланыс — Khudaibergen Yerassyl | Контакты — Khudaibergen Yerassyl | Contact — Khudaibergen Yerassyl |
| Privacy heading | content | See translations.kk.privacyTitle in src/content.ts | Конфиденциальность | Privacy statement |
| Project descriptions | content | Three localized records in src/content.ts | Three localized records in src/content.ts | Three localized records in src/content.ts |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Codex inspected the source and generated HTML. Corrected navigation accessibility labels, page headings and metadata. Owner language review remains pending. Technical category labels and decorative preview text still include English and require a final language review. |
| How the switch keeps the visitor on the same page | Locale links retain the page path. The React switch also retains the project fragment and scrolls to its target after rendering. Static HTML includes equivalent page links for all three languages. Browser interaction checks remain pending. |
| `lang` attribute per language | Generated documents use kk, ru and en. The React UI updates document language on navigation. |
| UTF-8 and Kazakh letters checked on the deployed site | Local HTML checks passed for UTF-8 declarations and absence of Unicode replacement characters across 12 routes. Public-hosting and visual checks of Kazakh letters remain pending. |

The prerenderer now reads translations and projects from src/content.ts. Static Contact pages include actual professional links and the privacy statement. All 12 generated routes passed file checks for metadata, language links and relevant project IDs/contact links. TypeScript, ESLint and the production build passed during this change. These file checks do not establish browser usability or translation accuracy.

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-02 | T-12 | Static content PASS; browser navigation pending |
| AC-02 | FR-03 | T-05, T-07 | Pending browser selection and owner verification |
| AC-03 | FR-06 | T-03, T-04, T-08 | Static portion PASS; browser switch pending |
| AC-04 | FR-08 | T-06 | URL inspection PASS; destination opening pending |
| AC-05 | NFR-01 | Browser checks pending | Pending |
| AC-06 | FR-10 | T-07 | HTML portion PASS; JavaScript-disabled browser check pending |

Partial checks are explicitly marked. Final PASS/FAIL values require completion of each criterion.

### 7.2 Executed tests

These 12 checks exercised local HTTP responses and generated HTML. They do not complete the nine-category browser and deployment test requirement. Full machine-readable results and execution timestamp are in evidence/local-checks.json.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Request all 12 locale/page URLs directly | All return HTTP 200 and a nonempty HTML document | All return HTTP 200 and a nonempty HTML document | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-02 | navigation | Inspect navigation links in every response | Each page links to all four pages in its locale | Each page links to all four pages in its locale | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-03 | language switching | Inspect language links in all 12 HTML responses | Each language link retains the page path | Each language link retains the page path | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-04 | language switching | Inspect generated titles and descriptions | Every page has a title, description and correct html lang | Every page has a title, description and correct html lang | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-05 | links | Inspect all Projects responses | All three stable project IDs and detail links exist | All three stable project IDs and detail links exist | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-06 | links | Inspect all Contact responses | Owner-approved LinkedIn and GitHub destinations are present | Owner-approved LinkedIn and GitHub destinations are present | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-07 | error handling | Read project HTML without executing scripts | All project titles, descriptions and technologies exist before JavaScript runs | All project titles, descriptions and technologies exist before JavaScript runs | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-08 | language switching | Decode response HTML as UTF-8 | UTF-8 declared and no replacement character in any response | UTF-8 declared and no replacement character in any response | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-09 | accessibility | Inspect static main landmark and h1 | One main and one h1 exist per static document | One main and one h1 exist per static document | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-10 | links | Resolve generated script and stylesheet paths against dist | All referenced local scripts and styles exist | All referenced local scripts and styles exist | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-11 | forms | Inspect static project HTML before JavaScript | No nonfunctional filter input or select is emitted into static HTML | No nonfunctional filter input or select is emitted into static HTML | PASS | Local Vite preview HTTP + Node assertions; no browser |
| T-12 | navigation | Compare About content with AC-01 | About includes university, major and previous school | Rebuilt About HTML contains KBTU, Computer Science and School No. 114 in kk, ru and en. | PASS | Local generated HTML inspection after rebuild; no browser |

Pending checks cover actual navigation and filtering, keyboard interaction, accessibility tools, browser compatibility, layouts at 320/375/768/1440 px, missing assets and public-hosting HTTPS/direct visits. Public URL is recorded in section 9.1.

Owner-reported browser check: the previously listed navigation, language, filter and contact scenarios worked in Google Chrome and Yandex Browser. Mobile checks used developer-tools device emulation. Browser versions and viewport widths were not supplied. This evidence does not establish results on a physical phone or all four required viewport widths.

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Node HTTP and HTML assertions | Twelve checks against local Vite preview | 12 PASS after rechecking T-12 against rebuilt About HTML. See evidence/local-checks.json. |
| TypeScript, ESLint, Vite | Previously executed compilation, lint and static build checks during localization work | PASS as recorded in section 6. |
| Lighthouse / axe / W3C | Performance, accessibility and markup validation | Pending execution. |

```text
npm run typecheck: exit code 0
npm run lint: exit code 0
npm run build: Generated 12 localized pages and the root page from shared content.
```

### 7.4 Manual user test

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A classmate | Checked access in Google Chrome, Mozilla Firefox and Yandex Browser, translation correctness across kk/ru/en, visual presentation and site functionality. | No issues or suggestions were reported by the classmate, as confirmed by the owner. | No corrections were required as a result of this user test. |

The owner reported that a classmate performed these checks. The owner confirmed that the classmate reported no issues. Exact browser versions were not recorded.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Owner-reported manual check passed | The owner opened the published HTTPS site and reported successful checks in Chrome and Yandex Browser. |
| Input validation | Pending browser verification | Filter implementation trims search input; full behavior remains to be tested. |
| Secret handling | Pending dedicated source and history scan | No conclusion from the HTML checks. |
| Authentication (none, or the threat model) | none | Public static portfolio design. |
| Graceful failure | Partial | T-07 confirms project content exists before scripts run. |
| Backup of source files | Initial snapshot exists | Original imported output recorded at 99ea9f6; current fixes need a new commit. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | Report sections 2–7 and the assignment README were available in the conversation and repository. |
| Repository map | site/src contains React and translations, site/scripts generates static pages, evidence records checks. |
| Constraints | InfinityFree static hosting, kk/ru/en, truthful owner-approved content and preservation of the initial Bolt snapshot. |
| Relevant files | App.tsx, content.ts, index.css, prerender.mjs, AGENTS.md and report.md. |

### 8.2 The agentic review

The owner continued the established README workflow with this exact message:

> приступай к следующему шагу

Codex interpreted this in the existing conversation context as permission to perform the section 8 review. The same assistant inspected the files directly.

Findings and verification:
- Requirements: the three projects and school are present. Full owner review of translations, completed subjects and achievements remains pending.
- Navigation: the custom click handler intercepted fragment links and depended on pathname state updates. Replaced it with standard anchor navigation so the browser handles fragments, history, direct visits and language URLs.
- Accessibility: the project result count lacked a live region. Added role=status, aria-live=polite and aria-atomic=true. Screen-reader verification remains pending.
- Privacy: Almaty was generated without confirmation in the supplied prompts. Removed that field and its visible output.
- Maintainability: static generation now shares content.ts, but separate React and static markup still require parity checks.
- Security: rendering uses React text interpolation and the static generator escapes content. A dedicated secret-history scan and public HTTPS review remain pending.
- npm run typecheck, npm run lint and npm run build passed after these changes.

### 8.3 Suggestions and decisions

The following are the assistant's implementation and review decisions. The owner must review them and add their own evaluation to the AI evidence.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Use ordinary anchors for internal and language navigation. | accepted | Browser navigation handles fragments and history directly. | RouteLink in App.tsx no longer prevents default navigation. Build and typecheck passed. |
| 2 | Announce changing filter counts through a polite live region. | accepted | Assistive technology needs a discoverable result update. | Result span in App.tsx has role=status and aria-live=polite. Browser verification pending. |
| 3 | Remove the unconfirmed Almaty location. | accepted | The owner's supplied profile prompt does not confirm it. | Location removed from content.ts and Home. |
| 4 | Treat a passing static About check as a complete AC-01 pass. | corrected | Static content confirms only part of the navigation criterion. | Section 7.1 records static content PASS with browser navigation pending. |
| 5 | Remove all FastAPI references because the portfolio uses static hosting. | rejected | The owner's prompts explicitly name FastAPI as a skill and project technology. | Those descriptions are retained; the website itself has no FastAPI service. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://yerassyl-portfolio.freehosting.dev/ |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | No hosting issue reported during the owner's manual checks in Chrome and Yandex Browser. |
| Known limitations | |

### 9.2 Checks on the deployed site

Screenshot evidence: launch-desktop.png reuses the English About screenshot also saved as lang-en.png. lang-kk.png and lang-ru.png show the corresponding About pages with the public URL visible. launch-mobile.png shows the mobile Projects layout; the browser address bar is outside that capture. These images document appearance, while interactive results are owner-reported.

The owner reported that the following deployed-site checks worked as expected: the root page, /kk/, /ru/about/, /en/projects/ and /ru/contact/; refreshing internal pages; language switching; project filtering; GitHub and LinkedIn links; and the mobile menu. This is owner-reported manual evidence. The public URL is recorded in section 9.1. The owner confirmed using Google Chrome and Yandex Browser. Mobile layout and menu were checked using developer-tools device emulation. Browser versions and exact viewport widths remain pending. Saved screenshots are available in evidence/. Checks of every route, every asset and all target viewport widths remain pending.

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
