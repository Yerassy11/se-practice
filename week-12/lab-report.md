# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` — приложение перенесено из `week-11/app/`; `src/App.tsx` совпадает с версией в ветке `week-11`. |
| Baseline commit — Part 1, step 5 | `4719b41` (`week-12: baseline frozen`) |
| Code-based stack (language, framework, test runner) | TypeScript, React 18, Vite 5, Vitest 4.1.12. |
| Low-code builder | Пока не выбран. |
| Assistant (tool) | Пока не выбран для Task 3. |
| Its exact model (with its version, or `not displayed`) | Пока не выбран для Task 3. |
| Where the code build ran (Bolt.new / my computer / Codespace) | Мой компьютер, Windows PowerShell; запуск проверок из `C:\Users\Acer\Desktop\SE\week-12\app`. |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `4719b41` — первый коммит с текущим приложением в `week-12/app/`. |
| The availability function (file and name) | `app/project/src/booking.ts`: `canBook` возвращает булево решение; `getBookingIssue` определяет причину. `app/project/src/lib/checkAvailability.ts`: `checkAvailability` формирует решение и сообщение для UI. |
| The booking data the page holds now | В `app/project/src/data/rooms.ts` восемь вымышленных помещений. По умолчанию выбрано `Engineering Hall A` (`r-001`, не заблокировано): 09:00–10:00 `Calculus I` и 12:00–14:00 `Physics 201`. Остальные: `r-002` заблокировано, без броней; `r-003` 10:00–12:00 и 15:00–17:00; `r-004` 08:00–09:00; `r-005` 13:00–14:00 и 19:00–20:00; `r-006` без броней; `r-007` заблокировано, 10:00–12:00; `r-008` 06:00–07:00 и 11:00–12:00. Данных `Room A-101` / B1 / B2 из нового контракта пока нет. |
| The behaviour I expect, in one sentence | Страница даёт выбрать помещение, текущее время и интервал начала–окончания, затем показывает `Available`, `Unavailable` или ошибку с причиной по правилам `canBook`, не изменяя существующие брони. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
PS C:\Users\Acer\Desktop\SE\week-12\app> npx vitest run

 RUN  v4.1.12 C:/Users/Acer/Desktop/SE/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 8ms
 ✓ project/src/explain.test.ts (14 tests) 33ms

 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  23:12:07
   Duration  437ms (transform 215ms, setup 0ms, import 270ms, tests 41ms, environment 0ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png` показывает терминал с запуском `npx vitest run`: оба файла и все 38 тестов прошли; интерфейс приложения на этом снимке не показан.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a start time and duration for the fictional Room A-101 and see whether it is available and why, so that I can choose a valid interval without changing existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Compare `start` with the `now` time input; if `start <= now`, return `past_time` and show “Check your input: choose a start time later than now.” | After the invalid-interval check, compare the two time inputs; show `past_time` and the same understandable feedback. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Validate the `durationMinutes` number input: non-integer or ≤ 0 gives `invalid_time`, > 120 gives `too_long`; show the corresponding validation message. | Apply the same ordered number checks in the workflow; show `invalid_time` or `too_long` with the allowed duration. |
| SC3 | Overlapping bookings are unavailable. | For B1 and B2, test `start < booking.end && end > booking.start`; return `overlap` and show `Unavailable` with the conflicting interval. Touching endpoints remain available. | Compute the same overlap formula against the fixed bookings table; show `Unavailable`, `overlap`, and the conflicting interval. |
| SC4 | Blocked room is unavailable. | If the `roomBlocked` checkbox is checked, return `room_blocked` and show `Unavailable: Room A-101 is blocked.` | If the blocked switch is on, output `room_blocked` and show the same unavailable decision and reason. |
| SC5 | Display a clear decision without changing existing bookings. | Show `Available` or `Unavailable` with `reasonCode` and `message` in the result panel; checking only reads the constant B1/B2 list. | Show the computed decision, `reasonCode`, and `message`; the workflow only reads the fixed B1/B2 table and does not add or edit rows. |
| SC6 | Invalid input receives understandable feedback. | Show `Check your input` with a specific message for `invalid_time`, `past_time`, or `too_long` (including an interval ending after 24:00). | Show a validation message beside the form and the same specific `reasonCode` for each invalid input. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `HH:MM`, same day; must be after `now` | Time input | Time input |
| `durationMinutes` | Whole minutes; valid range 1–120, invalid values receive feedback | Number input | Number input |
| `roomBlocked` | Boolean: yes/no | Checkbox | Switch or checkbox |
| `now` | `HH:MM`, same day; 09:00 in test cases | Time input, initially 09:00 | Time input, initially 09:00 |
| `bookings` | Read-only fixed list: B1 10:00–11:00 and B2 14:00–15:00, on the request day | Constant data | Read-only fixed data/table |
| `isAvailable` | Boolean: `true` or `false` | Result object, displayed as Available/Unavailable | Computed output, displayed as Available/Unavailable |
| `reasonCode` | Exactly `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, or `available` | Result object | Computed output |
| `message` | Clear sentence explaining the decision or validation error | Read-only result text | Read-only result text |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/project/src/availabilityContract.ts` — `toMinutes` and the first three branches of `checkAvailability` | Parses same-day `HH:MM`, rejects invalid duration/end time, past start and durations over 120 minutes in the specified order. |
| Availability calculation | `app/project/src/availabilityContract.ts` — `checkAvailability` | Checks blocked status and strict overlap against frozen B1/B2, then returns `isAvailable`, one of six `reasonCode` values and `message` without changing bookings. |
| UI display | `app/project/src/AvailabilityContractPanel.tsx` — `AvailabilityContractPanel` (mounted by `App`) | Accepts start, duration, current time and blocked status; shows fixed bookings, decision, reason code and message. |

### 4.2 How to run it

```text
cd week-12/app/project
npm ci
npx vitest run
npm run build
npm run dev
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

````text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my existing React + TypeScript Vite application. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.The deck's scenario (slide 12): **one fictional campus room with a fixed set of existing bookings.
A student selects a future start time and a duration. The system returns Available or Unavailable
with a clear reason.** No real personal data, no login, no payment, no production database. The
*Explain availability* feature of Week 11 is **not required**. It may stay in your project.

### 3.1 The fixed data

```text
Room:            Room A-101 (fictional)
Bookings:        B1 10:00-11:00    B2 14:00-15:00     (the same day as the request)
Current time:    09:00 for every test case (an input on the page, so the tests do not depend
                 on the clock)
Room status:     blocked = no, unless a case says yes
```

Your Week 10–11 page already has B1 and a current-time field. **Add B2.** It makes T7 possible.

### 3.2 Inputs and outputs (deck slide 24)

| Field | Direction | Type and allowed values |
| --- | --- | --- |
| `start` | input | a time `HH:MM`, the same day |
| `durationMinutes` | input | a whole number of minutes |
| `roomBlocked` | input | yes / no |
| `now` | input | a time `HH:MM` (09:00 in the tests) |
| `bookings` | input | the fixed list of §3.1, never changed by a check |
| `isAvailable` | output | true / false |
| `reasonCode` | output | one of the six codes below |
| `message` | output | the sentence the student sees |

Keep the field names and the codes **spelled exactly as here** in both builds, even where a builder
or a language would rename them. A renamed code is a different contract.

### 3.3 The rules, in this order, and the six reason codes

These are Week 11's codes, with the request given as a start and a duration (end = start + duration):

| Order | Rule | `reasonCode` | Example `message` |
| --- | --- | --- | --- |
| 1 | the duration is not a whole number, or is 0 or less, or the end is after 24:00 | `invalid_time` | Enter a duration from 1 to 120 minutes. |
| 2 | the start is not after the current time | `past_time` | Choose a start time later than now. |
| 3 | the duration is more than 120 minutes | `too_long` | A booking can last at most 120 minutes. |
| 4 | the room is blocked | `room_blocked` | Room A-101 is blocked. |
| 5 | it overlaps a booking: `start < booking.end` and `end > booking.start` | `overlap` | Overlaps the booking 10:00-11:00. |
| 6 | none of the above | `available` | Room A-101 is available 11:30-12:30. |

The messages are examples: word yours as you like, but they must be clear (SC6). The codes and the
order are fixed. A booking that only **touches** another one (ends at 14:00 when B2 starts at
14:00) does not overlap.

### 3.4 The shared acceptance criteria (deck slide 13)

The deck numbers these AC1–AC6. Your project's suite already uses AC1–AC6 for Week 10's contract,
in a different order, so this lab calls the shared criteria **SC1–SC6**. The text is the deck's:

```text
SC1 Start time must be in the future.
SC2 Duration must be greater than zero and at most 120 minutes.
SC3 Overlapping bookings are unavailable.
SC4 Blocked room is unavailable.
SC5 Display a clear decision without changing existing bookings.
SC6 Invalid input receives understandable feedback.
```

### 3.5 The eight cases (deck slide 27)

Every case uses the fixed data of §3.1 (now 09:00, B1 and B2, not blocked unless stated):

| ID | Case | Input | Expected |
| --- | --- | --- | --- |
| T1 | valid free interval | 11:30, 60 min | Available · `available` |
| T2 | overlap with an existing booking | 10:30, 60 min | Unavailable · `overlap` |
| T3 | blocked room | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` |
| T4 | duration = 0 | 11:30, 0 min | validation error · `invalid_time` |
| T5 | duration = 121 minutes | 11:30, 121 min | validation error · `too_long` |
| T6 | past start time | 08:00, 30 min | validation error · `past_time` |
| T7 | adjacent, non-overlapping interval | 13:00, 60 min (ends when B2 starts) | Available · `available` |
| T8 | booking data unchanged after checks | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` |

Copy the **Input** and **Expected** columns into §6 of the worksheet **before you build anything**
(deck slide 24: "prepare a common set of test inputs before implementation"). The checker compares
your expected column with this table.
````

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

````text
## **Smart Campus — Implementation**

The implementation will use the existing React + TypeScript/Vite architecture, with the booking rules separated from the interface.



The contract is fixed:

- **Room:** Room A-101, fictional.
- **Existing bookings:** B1 (10:00–11:00) and B2 (14:00–15:00).
- **Default current time:** 09:00, manually editable.
- **Inputs:** `start`, `durationMinutes`, `roomBlocked`, `now`, `bookings`.
- **Outputs:** `isAvailable`, `reasonCode`, `message`.
- **Rules:** evaluated in the exact specified priority order.
- **SC1–SC6:** preserved without changing their definitions.

One important distinction: `unchanged` in T8 is a **test assertion**, not a seventh `reasonCode`. The application will continue using exactly the six permitted reason codes.



The availability checker will be deterministic and read-only. It will not use the system clock, modify bookings, create reservations, or contact external services.

## **Implementation files**

**Download Smart Campus implementation patch⁠**



ZIP containing 4 source files and integration instructions

|   |
| - |

File

|   |
| - |

Purpose

|   |
| - |

`src/availabilityContract.ts`

|   |
| - |

Pure booking rules, six exact reason codes, B1 and B2

|   |
| - |

`src/AvailabilityContractPanel.tsx`

|   |
| - |

React form, decision, readable feedback

|   |
| - |

`src/availabilityContract.css`

|   |
| - |

Responsive UI styling

|   |
| - |

`src/availabilityContract.test.ts`

|   |
| - |

T1–T8 and additional regression tests

|   |
| - |

`README.md`

|   |
| - |

Integration, commands, and limitations

## **Verification**

 8/8 direct contract checks passed

The deterministic TypeScript module compiled successfully, and direct Node.js assertions passed for T1–T8.



**Important:** These were independent checks, not a Vitest run inside your actual application. I have not verified the React build, full legacy test suite, or browser behavior.

## **Integration into your existing application**

The patch is additive: it does not overwrite your existing `booking.ts`, remove previous tests, or delete the optional Explain Availability feature.



Copy the four source files into your Vite application's `src/` directory. Then add this import to your existing `App.tsx`:
```javascript
import { AvailabilityContractPanel } from './AvailabilityContractPanel';
```

Render it within your existing JSX:
```
<AvailabilityContractPanel />
```

Finally, run these commands from the Vite application's directory:
```arduino
npm install
npx vitest run
npm run build
npm run dev
```

### **Limitations**

The implementation supports only one fictional room and same-day requests. It does not persist bookings, integrate with a database, or handle concurrent reservations. The new panel is independent of your previous UI, so final integration into the original room-selection flow has not been verified.



The supplied source is ready for integration, but **full acceptance requires running the original application's tests and build successfully**.
````

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/availabilityContract.ts` | Added a pure checker, fixed B1/B2, six reason codes and ordered rules. | accept | The rule order, endpoint overlap condition and read-only data match the common contract; T1–T8 and boundary tests pass in the application. |
| `src/AvailabilityContractPanel.tsx` | Added a start+duration form, editable `now` and blocked status, fixed bookings and a result display. | modify | I changed the title for `invalid_time`, `past_time` and `too_long` from `Unavailable` to `Check your input` so validation errors are distinguishable. |
| `src/availabilityContract.css` | Added scoped form and result styles with a narrow-screen media query. | accept | It does not alter the legacy CSS globally; the 480 px rule reduces panel spacing. Visual screenshots remain unverified. |
| `src/availabilityContract.test.ts` | Added T1–T8 plus ten boundary and priority tests. | accept | The tests run under the actual Vitest setup alongside the 38 legacy tests; all 56 pass. |
| `src/App.tsx` | The assistant's README instructed adding the panel to the existing multi-room page. | modify | I mounted the supplied panel as the single visible page, since the shared contract and `AGENTS.md` require one fictional room; the old multi-room UI would conflict with that scope. |
| Patch `README.md` | Supplied integration instructions and limitations. | reject | The course `week-12/README.md` is read-only; I reviewed these instructions but did not overwrite it. |

The supplied ZIP is `smart-campus-contract-patch.zip`. I did not count the assistant's claimed independent 8/8 checks as an application result. In the real application, `npx vitest run` passed 56/56 tests and `npm run build` succeeded.

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

The supplied CSS keeps the form in one column and reduces panel spacing below 480 px, targeting a 375 px screen. The development server returned HTTP 200. `code-desktop.png` and `code-narrow.png` have not been captured: the permission request to launch local headless Chrome for screenshots was rejected (`rejected by user`). Browser rendering and visual layout are therefore not yet verified.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

For T8, “unchanged” describes the booking-data inspection; it is not a `reasonCode`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min | Available · `available` | | | | |
| T8 | After running T1–T7, inspect bookings | exactly B1 and B2 unchanged | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
