# SIS #06 — Report

**Name:** Khudaibergen Yerassyl
**Group:** Monday 16:00-19:00
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Study Room Planner helps me plan a study session around a fictional room schedule. |
| The feature (one line) | I can check whether Room A-101 is free for my entire proposed session and see the reason for the result. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript |
| Low-code platform and plan | Google Sheets, free Google account plan |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | Astra-6|
| Environment (OS, browser, editor, runtime versions) | Windows 11, Google Chrome 158.0.8127.108, Visual Studio, Node.js v25.6.0 (installed locally) |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

As a student planning a study session, I want to know whether I can use Room A-101 for the whole session before I suggest a time to my classmates. A room can be free when I arrive but already booked before I finish. I am starting Study Room Planner from scratch. In my baseline commit (`a932e95`), the code and low-code folders contain only placeholders. I will build both versions from the rules below using fictional data.

I enter a start time, a duration in minutes, the current time and whether the room is blocked. I supply the current time explicitly so I can repeat the same check in JavaScript and Google Sheets. Both versions use two fictional bookings: B1 runs from 10:00 to 11:00 and B2 from 14:00 to 15:00. A session may start as soon as another ends.

I expect a yes or no answer, a reason code and a short message explaining the result. If my session overlaps a booking, I can change the time and check again. Checking a time never creates a reservation or changes either booking. Accounts, payments and external APIs are outside the scope of my project.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A malformed start or current time, a duration that is not a positive whole number, or an end after 24:00 returns `invalid_time`. | invalid input | I try `9:00` in each time field, durations of 0 and 1.5, and 23:30 for 31 minutes. Each must return this code. |
| AC2 | A start equal to or earlier than now returns `past_time`. | failure | I set now to 09:00 and try 09:00 and 08:59 for 15 minutes. |
| AC3 | A duration above 120 minutes returns `too_long`. Exactly 120 minutes is allowed if the other checks pass. | normal | With now at 09:00 and the room unblocked, I try 11:00 for 120 and 121 minutes. I expect `available` and `too_long`, respectively. |
| AC4 | A blocked room returns `room_blocked` once the time and duration checks pass. | failure | I set now to 09:00 and request 11:30 for 30 minutes with blocking enabled. |
| AC5 | Overlapping either booking returns `overlap`. Touching a booking endpoint is allowed. | normal | With now at 08:00 and blocking off, I try 09:30 and 13:30 for 31 minutes each. Both must overlap. At 30 minutes both must fit. |
| AC6 | The UI displays `isAvailable`, `reasonCode` and an explanatory `message`. Checking leaves the bookings intact. | normal | I repeat each example below, compare all three fields with the expected result and confirm that B1 and B2 retain their original times. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | For fictional Room A-101, `start` and `now` are strings in 24-hour `HH:MM` format, from `00:00` to `23:59`. `durationMinutes` is a positive whole number. `roomBlocked` is Boolean (yes/no). `bookings` is the fixed, read-only list B1 10:00–11:00 and B2 14:00–15:00. |
| Outputs | `isAvailable` is Boolean and true only for `available`. `reasonCode` is the first matching code below. `message` explains the result in plain English. |
| Rules | I apply the same order in both versions. (1) Return `invalid_time` for malformed times, a non-integer or non-positive duration, or an end later than 24:00. End is start plus duration in minutes. (2) Return `past_time` if start ≤ now. (3) Return `too_long` if duration exceeds 120 minutes. (4) Return `room_blocked` if blocking is on. (5) Return `overlap` if any booking satisfies `start < booking.end` and `end > booking.start`. (6) Otherwise return `available`. |
| Error feedback | For a rejected request, I expect the message to identify the first failed check and explain the relevant time requirement, duration limit, room block or booking conflict. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | start 11:00, durationMinutes 120, roomBlocked no, now 09:00 | true, `available`, “Room A-101 is free for the whole session.” |
| 2 | start 13:30, durationMinutes 31, roomBlocked no, now 09:00 | false, `overlap`, “Your session overlaps booking B2.” |
| 3 | start 14:00, durationMinutes 30, roomBlocked yes, now 14:00 | false, `past_time`, “Choose a start time later than the current time.” |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | availability.mjs | I use `validateTimes` to check both time strings, the duration and the midnight limit. |
| Core logic | availability.mjs | I use `checkAvailability` to apply the rules in priority order and return the availability, reason code and message. |
| User-facing output | form.mjs | I read the form values, call `checkAvailability` and display its three output fields in the result section of `index.html`. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```powershell
& "$env:LOCALAPPDATA\Programs\Python\Python311\python.exe" -m http.server 8765 --bind 127.0.0.1 --directory sis-06/code
```

I run this from the repository root and open <http://127.0.0.1:8765/>.

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

In [my browser demonstration](evidence/code-availability.png), I check 10:30 for 60 minutes with the current time set to 09:00 and the room unblocked. The result shows `false`, `overlap` and a message identifying B1.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked the assistant to follow the README up to the next commit. It implemented the JavaScript availability rules. | I wanted to check the rules before adding the form. |
| 2 | prompt | I asked the assistant to connect an HTML form to `checkAvailability`, check two sessions in the browser and save a screenshot. | I wanted to see the result a student would get after clicking Check availability. |
| 3 | decision | I chose start times of 11:30 and 10:30 for the browser check. I kept the duration at 60 minutes, set the current time to 09:00 and left the room unblocked. | Changing only the start time lets me see whether the form distinguishes a free session from one that overlaps B1. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | Free Google account plan |
| Built-in AI used? (`no` / `yes`: what it generated) | No. I used Codex to prepare the workbook and checked it in Google Sheets. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `Study Room Planner.xlsx` contains the schedule, inputs and formulas. |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | On the Room A-101 sheet, I enter start and now as text in B2 and B4, duration in minutes in B3, and yes or no for roomBlocked in B5. |
| Rules | B8 returns the first matching code in this order: invalid_time, past_time, too_long, room_blocked, overlap, available. |
| Outputs | I read isAvailable in B7, reasonCode in B8 and the message in B9. For overlap, the message includes the booking ID. |
| Sample data | D2:F3 holds B1 (10:00–11:00) and B2 (14:00–15:00). I use the same schedule for every check. |
| Expressions | E7:E9 calculate start, current and end minutes. E10 compares the session against each booking using strict inequalities. B7 tests whether B8 equals "available", and B9 uses VLOOKUP to select the matching message. |

With now at 09:00 and the room unblocked, I checked two 60-minute sessions. [Starting at 11:30](evidence/lowcode-available.png) returned `available`. [Starting at 10:30](evidence/lowcode-availability.png) returned `overlap` and identified B1.

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Automatic time formatting can hide the difference between 9:00 and 09:00. | I keep B2 and B4 in plain-text format. The formulas check the two-digit hours and minutes before using them. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

I use a fictional room and two fixed bookings. I supply the current time and room status manually so I can repeat each case. Google Sheets calculates the availability result from those inputs.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 11:30 for 60 minutes | `available`, true | true, `available` | PASS | true, `available` | PASS |
| T2 | error | 10:30 for 60 minutes | `overlap`, false | false, `overlap` (B1) | PASS | false, `overlap` (B1) | PASS |
| T3 | error | 11:30 for 60 minutes, roomBlocked = yes | `room_blocked`, false | false, `room_blocked` | PASS | false, `room_blocked` | PASS |
| T4 | invalid | 11:30 for 0 minutes | `invalid_time`, false | false, `invalid_time` | PASS | false, `invalid_time` | PASS |
| T5 | boundary | 11:30 for 121 minutes | `too_long`, false | false, `too_long` | PASS | false, `too_long` | PASS |
| T6 | error | 08:00 for 30 minutes | `past_time`, false | false, `past_time` | PASS | false, `past_time` | PASS |
| T7 | boundary | 13:00 for 60 minutes, ending exactly when B2 starts at 14:00 | `available`, true | true, `available` | PASS | true, `available` | PASS |
| T8 | repeated | I run T1 twice in succession with the same inputs. | `available`, true both times. After both checks the list still contains only the original B1 and B2. | true, `available` twice. B1 and B2 retained their original times. | PASS | true, `available` twice. B1 and B2 retained their original times. | PASS |

For all eight cases I use Room A-101, `now = 09:00`, B1 (10:00–11:00) and B2 (14:00–15:00). I set `roomBlocked = no` except in T3.

I tested the JavaScript function in Node.js and recalculated the formulas in the exported XLSX locally with the artifact-tool spreadsheet engine. Both returned the same Boolean, reason code and message in each case. The screenshots in §4.2 also confirm T1 and T2 directly in Google Sheets. For T8, I compared the bookings before and after the two consecutive checks.

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
