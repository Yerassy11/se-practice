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
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | |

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
| About — university, major and previous school | planned | planned | planned | Owner's education history, described in their own words | Verify accuracy and clear each detail for public display. |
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
| Previous school | public | Use only the owner-approved school description. |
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
| AI-generated bias | A translation could introduce a gender assumption or change the meaning of an education or career description. | Compare kk, ru and en against the owner's intended meaning and revise stereotyped or misleading wording before release. |
| Account security | A leaked hosting credential could let someone replace the public portfolio. | Use unique passwords, enable two-factor authentication where supported, and check commits and screenshots for credentials before sharing. |

### 3.4 Contact method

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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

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
