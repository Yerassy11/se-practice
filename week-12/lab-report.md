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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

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
