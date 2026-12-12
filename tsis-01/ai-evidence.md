# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Additional partial Bolt exchange

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Bolt.new  ,model is not displayed|
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | requirements |

### Prompt

```text
When translating languages, some banners and inscriptions are not translated, please fix it
```

### Response

```text
Thoughts
I will check all visible static labels and pre-rendered pages to identify instances where the language remains English even after a switch.
```

### My evaluation

The response focused on the English labels that remained after switching languages. It described a planned inspection but provided no completed changes or verification results. I therefore followed it with a more specific request covering translations, active-page identification and keyboard operation.

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Bolt |
| Date | 2026-12-09 |
| Context given (files, requirements, constraints) | I provided my name, age, technical skills, university, major, year of study, English level, hobbies and professional contact links in the prompt. |

### Prompt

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

### Response

```text
I’ll review the starter files, then build the multilingual portfolio and verify the static production output.

Built a polished multilingual portfolio in Kazakh, Russian, and English with responsive Home, About, Projects, and Contact pages, dark/light visual styling, accessible navigation, language switching, professional links, and privacy messaging.

The static build now generates direct-loadable localized pages for all required routes and works without JavaScript for essential content. Automated build, type, and code-quality checks passed. Project cards remain an honest empty state until you provide approved project titles, descriptions, technologies, and images; translations are marked for your review.
```

### My evaluation

I used the generated portfolio as a starting point because it included the four requested pages and three languages. I later ran the development server and production build successfully. The project section needed information from me, so I supplied three real projects in the next request. Translation and accessibility details still required checking.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new; exact model not supplied |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | I supplied three project descriptions and their technology stacks for the existing portfolio. These were the online store, Shumaq and the movie platform. |

### Prompt

```text
Добавь к проектам онлайн магазин(фаст-апи,реакт,celery,redis,postgre sql,RAG),платформу для прослушивания музыки Shumaq(Angular,Django DRF),платформа для просмотра фильмов(со встроенными МЛ моделями,фаст апи и реакт в основе архитектуры)
```

### Response

Original response supplied by the owner:

```text

Добавил в портфолио три проекта:

- Онлайн-магазин: FastAPI, React, Celery, Redis, PostgreSQL, RAG.
- Музыкальная платформа Shumaq: Angular, Django REST Framework.
- Платформа для просмотра фильмов: встроенные ML-модели, FastAPI, React.

Проекты отображаются на главной и странице Projects, поддерживают стабильные ссылки, технологии, локализацию и фильтрацию по названию и стеку. Все статические страницы для `kk`, `ru` и `en` пересобраны, проверка сборки, типов и качества кода прошла успешно. Переводы пока отмечены как ожидающие авторской проверки.

```

#### English translation

The following is a translation of Bolt's response. Verification statements are attributed to Bolt.

I added three projects to the portfolio:

- Online store: FastAPI, React, Celery, Redis, PostgreSQL, RAG.
- Shumaq music platform: Angular, Django REST Framework.
- Movie streaming platform: integrated ML models, FastAPI, React.

The projects appear on Home and Projects, with stable links, technology labels, localization, and filtering by name and technology stack. All static pages for `kk`, `ru`, and `en` have been rebuilt. The build, type checks, and code-quality checks passed. Translations are still marked as awaiting owner review.

The owner confirmed that commit 99ea9f6 contains the output after this second exchange, including all three projects.

### My evaluation

The response incorporated the three projects and technology stacks I supplied. I kept these cards and later tested the published site, including language switching and filtering. Further improvements should explain my individual contribution and provide public project links where available.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Codex, GPT-6 Astra |
| Date |  2026-12-10 |
| Context given (files, requirements, constraints) | My prompt specified FR-06, FR-07 and NFR-03, three-language completeness, active-page indication and keyboard operation of the mobile menu. It requested separate source and browser findings. |

### Prompt

```text
Evaluate the current site 
against requirements FR-06, FR-07, and NFR-03.

Check for the completeness of interface translations (into Kazakh, Russian, and English), the presence of the `aria-current` attribute on the active page, and the functionality of the mobile menu—specifically, its operation via keyboard and its ability to be closed using the Escape key.

Begin by conducting the evaluation without modifying the source code. For each issue identified, specify the file, the expected versus actual behavior, the steps to reproduce, and the relevant requirement.

Distinguish between findings from source code analysis and those from browser-based testing. If a browser is unavailable, explicitly list the scenarios that could not be tested. Do not claim a test has passed unless it has actually been performed.
```

### Response

```text
I reviewed the current source against FR-06, FR-07 and NFR-03. The source inspection identified three issues.
Finding	File	Expected behavior	Observed implementation	Requirement
Incomplete interface translations	src/content.ts, src/App.tsx	Interface descriptions should follow the selected language.	The Russian and Kazakh versions retain English text such as “Backend developer · AI & LLM engineering”, “Backend · AI · Systems”, and preview labels including “first”, “focused” and “minded”.	FR-06
Missing current-page accessibility attribute	src/App.tsx	The active navigation link should expose aria-current="page".	The active link receives the is-active CSS class, but no aria-current attribute.	FR-07, NFR-03
Missing Escape handling for the mobile menu	src/App.tsx	Escape should close the open menu and return focus to its toggle button.	The menu uses React state and a click handler. There is no Escape handler or explicit focus restoration.	NFR-03


To reproduce the translation issue, open Home and About in Russian and Kazakh and inspect the hero, preview, footer and skill headings.

To verify current-page identification, open each main page and inspect the active navigation link in the browser accessibility tree.
```

### My evaluation

This review identified concrete files and connected the findings to FR-06, FR-07 and NFR-03. I used the untranslated labels, missing aria-current attribute and missing Escape handling to define the next debugging request. These findings showed which details still needed attention despite the successful build.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Codex, GPT-6 Astra |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | My prompt specified centralized translations, aria-current, Escape handling with focus restoration, the existing design and dependencies, and a static InfinityFree build. |

### Prompt

```text
Fix the confirmed issues from the previous review.
Limit changes to interface translations, indicating the current page, and keyboard navigation for the mobile menu.

Keep new translations centralized in `src/content.ts`.
Add `aria-current="page"` to the link for the current section.
Pressing the Escape key should close an open mobile menu and return focus to the menu-opening button.

Retain the three languages, the current design, the actual information about me, and the static build for InfinityFree. Use the project's existing dependencies.

Run the available checks, including type checking, linting, and the build process.
```

### Response

```text
I will address the three issues identified in the source review.

First, I will move the remaining English interface descriptions into the centralized translation resources in src/content.ts and provide Kazakh, Russian and English equivalents. Technology names such as React, FastAPI and PostgreSQL will retain their established names.

Second, I will update RouteLink to accept an aria-current attribute and apply aria-current="page" to the active main-navigation link.

Third, I will add Escape handling to the mobile menu. When the menu is open, pressing Escape will close it and return focus to the toggle button. The implementation will use a button reference and clean up its keyboard listener.
```

### My evaluation

The proposed changes addressed the three findings while retaining the current design and static-hosting architecture. Centralized labels would simplify translation maintenance, and aria-current and focus restoration would improve navigation. The response describes intended work, so implementation and test results are still needed before these fixes can be recorded as completed.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Codex, GPT-6 Astra |
| Date |  2026-12-10  |
| Context given (files, requirements, constraints) | My prompt identified the project path, README and FR-06, FR-07, NFR-03 and NFR-07. It requested evidence-based review, static/React content comparison and honest verification results. |

### Prompt

```text
Conduct a final review of the modified code in the project located at:
C:\Users\Acer\Desktop\SE\tsis-01.

Evaluate the changes against the requirements specified in the README, as well as requirements FR-06, FR-07, NFR-03, and NFR-07. Assess accessibility, translations, maintainability, security, and the compatibility of the static build with InfinityFree.

For each issue identified, specify the affected file, the underlying rationale, the level of importance, and a proposed solution. Verify that the content of the React interface remains consistent with the generated HTML.

Provide a separate list of the checks performed and any remaining limitations. Do not invent issues simply to increase the count. Present your findings for my review so that I may mark each one as "accepted," "corrected," or "rejected" in the final report.
```

### Response

```text
I reviewed the available source findings against FR-06, FR-07, NFR-03 and NFR-07. Three issues remain open in the current implementation.
1. Incomplete localization — medium priority. src/content.ts and src/App.tsx contain English interface descriptions that remain visible in Russian and Kazakh. Move these descriptions into the shared translation resources and review all three versions.
2. Missing current-page semantics — medium priority. The navigation in src/App.tsx identifies the active page visually through a CSS class. Add aria-current="page" so assistive technology can identify it.
3. Incomplete mobile keyboard interaction — medium priority. The menu has a native button and appropriate expanded-state attributes, but lacks Escape handling and explicit focus restoration.
```

### My evaluation

The review identified three outstanding issues related to the requirements. The translation and keyboard-navigation recommendations are relevant to visitors using different languages and input methods. These findings should be resolved before the corresponding requirements are considered fully satisfied. Browser and screen-reader verification remains necessary.

---

## Exchange 7

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Codex, GPT-6 Astra |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | React components, content.ts, the static generator, earlier review findings and the remaining checker failures in the SE repository. |

### Prompt

```text
исправь остальные ошибки(НЕ ПИШИ НИЧЕГО ПРО owner must review и в таком роде),если от меня что то понадбится дай знать
```

### Response

```text
Исправления кода готовы: активная страница получила aria-current, Escape закрывает меню и возвращает фокус на кнопку, оставшиеся подписи перенесены в словарь переводов. TypeScript, ESLint и сборка проходят.

В AI evidence причина одного FAIL оказалась технической: ответ Exchange 2 был записан вне блока кода, который читает проверяющий скрипт. Исправлю формат и отмечу реальный инструмент для ответов, подготовленных здесь.
```

### My evaluation

I requested fixes to the remaining issues while keeping the existing portfolio. This exchange produced a shared skill-label translation function and changes to navigation semantics and menu behavior. The recorded typecheck, lint and build results support compilation and build correctness. Browser interaction and the final hosted release need separate verification.