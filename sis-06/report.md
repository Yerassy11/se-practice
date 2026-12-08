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

I gave Codex the JavaScript version, the contract in §2.3 and T1–T8 in §5. I requested a read-only review in chat. Git status showed the same pre-existing untracked package-lock.json before and after the review.

What you sent, exactly:

```text
вот мой промпт"I want you to conduct a full review of my JavaScript version of the Study Room Planner in sis-06/code/. Compare the behavior with the contract in §2.3 of sis-06/report.md, and the test coverage with the T1–T8 scenarios in §5.\
\
Work in read‑only mode. Respond in the chat. Do not create or modify files, do not apply any fixes.\
\
Consider all five areas: correctness, security, maintainability, testing, and error handling. Trace the path of the request from the input in the HTML form to the result on the screen. In particular, check which message the student will receive if the request violates two rules at once.\
\
Give me a numbered list of comments for my self-review. For each, specify the area, file, and function or string, the expected behavior, the possible problem, and the way to check it. Where the output depends on the browser’s behavior or the test run, explicitly indicate what else needs to be checked. If no specific problems are visible in any area, state that.",сделай то что требуется по readme
```

The answer, pasted unedited:

```text
The JavaScript rule order matches §2.3. For the report’s example with start = now = 14:00, duration 30, and the room blocked, I ran checkAvailability in Node.js. It returned false, past_time, and “Choose a start time later than the current time.” The form writes that message directly to the result panel. The main issues I found concern the feedback a student sees and what T1–T8 can establish about the interface.

The request starts in index.html. The submit handler reads start and now as strings, duration through valueAsNumber, and room status through checked. It passes those values to checkAvailability, writes the three returned fields using textContent, and reveals the result. [Form handler (line 4)](C:/Users/Acer/Desktop/SE/sis-06/code/form.mjs:4)
1. Correctness — a previous result can appear to describe an edited request. After a successful check, the result panel stays visible. The handler updates it only on submission. A student can change the start from 11:30 to 10:30 and see available beside inputs that overlap B1. The expected interface behavior is to make clear which inputs the visible result describes. Browser check: submit T1, change only the start to 10:30, and inspect the panel before pressing the button again. This interaction was identified from the source and still needs visual verification. [Result display (line 13)](C:/Users/Acer/Desktop/SE/sis-06/code/form.mjs:13)
2. Failure handling — distinct input errors produce the same advice. validateTimes returns null for malformed times, invalid durations, and sessions ending after midnight. The resulting invalid_time code is correct, but the message lists all the requirements together. It does not tell the student whether to correct the start, current time, or duration. Check: compare start = 9:00, duration 30, with start = 23:30, duration 31, holding now = 09:00. I ran both and got the same message. This is a feedback-specificity issue under §2.3. [Validation (line 15)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:15) · [Message selection (line 33)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:33)
3. Maintainability — the displayed schedule and the decision logic have separate copies of B1/B2. The two copies currently agree. A future change to only one would let the page display one schedule while judging requests against another. Check: compare the HTML’s B1 10:00–11:00 and B2 14:00–15:00 with the module’s minute ranges 600–660 and 840–900. Both definitions must be inspected to verify a single schedule. [Displayed bookings (line 24)](C:/Users/Acer/Desktop/SE/sis-06/code/index.html:24) · [Bookings used by the rules (line 1)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:1)
4. Testing — T1–T8 exercise individual rejection codes but leave rule priority untested. A change that checks overlap before blocking could still pass T2 and T3 because neither combines both conditions. Check: use 10:30, duration 30, now = 09:00, blocked yes. I observed room_blocked and “Room A-101 is blocked.” I also tried 23:30 for 121 minutes and observed invalid_time: crossing midnight takes priority over too_long. Both results agree with the contract. [Rule order (line 31)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:31)
5. Testing — the suite covers one side of several boundaries. T5 checks 121 minutes, while exactly 120 is also important. T7 checks ending when B2 starts, while starting when B1 ends exercises the other overlap comparison. Check: 11:00 for 120 minutes covers both missing edges in one request. I observed available. I also observed available for 23:30 plus 30 minutes and invalid_time for 31. These are gaps in the recorded T1–T8 suite; the current function produced the expected results. [Duration rule (line 40)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:40) · [Overlap comparison (line 46)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:46)
6. Failure handling — the form has no visible fallback if its module fails to load. The button is active in the initial HTML, but form.mjs supplies both the click behavior and the call that prevents ordinary form submission. A student should be able to distinguish a processing failure from an availability decision. Browser check: with JavaScript disabled for the local page, reload and press Check availability. Inspect whether the page navigates and whether it explains why no result appears. This is a source-based finding; I did not run the browser failure scenario. [Form and button (line 26)](C:/Users/Acer/Desktop/SE/sis-06/code/index.html:26) · [Module entry point (line 42)](C:/Users/Acer/Desktop/SE/sis-06/code/index.html:42)
7. Security — the reviewed output path handles results as plain text. The expected behavior is for typed input to remain data. The time parser accepts a strict HH:MM format, the overlap message uses a fixed booking ID, and the UI assigns output through textContent. I found no concrete injection issue along this path. Check: enter hello as the start time and inspect the result. The expected code is invalid_time, with the application’s validation message. [Time parser (line 6)](C:/Users/Acer/Desktop/SE/sis-06/code/availability.mjs:6) · [Output assignment (line 14)](C:/Users/Acer/Desktop/SE/sis-06/code/form.mjs:14)

The review was read-only. Git status was identical before and after, including the pre-existing untracked package-lock.json.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Editing a checked session left the previous result visible. | correctness | I submitted T1, changed the start to 10:30 and dispatched an input event to the form handler. | confirmed | `code/form.mjs:4` (before fix). The panel still showed `available` for the edited inputs. |
| 2 | Different validation failures gave identical advice. | failure handling | I tried 9:00 for 30 minutes and 23:30 for 31 minutes. | confirmed | `code/availability.mjs:34` (before fix). Both returned `invalid_time` with the same message listing all requirements. |
| 3 | The schedule is defined twice. | maintainability | I compared the displayed times with the minute ranges in the booking array. | confirmed | `code/index.html:24` and `code/availability.mjs:2` agree on B1/B2, but changing either copy alone would leave the other stale. |
| 4 | The suite misses precedence between blocking and overlap. | testing | I compared T2 and T3, then checked 10:30 for 30 minutes with blocking on. | confirmed | T2 and T3 isolate each rule. The combined case returned `room_blocked` as required. |
| 5 | The suite misses the allowed 120-minute limit and a start exactly at the end of B1. | testing | I checked 11:00 for 120 minutes and compared it with T5 and T7. | confirmed | The result was `available`. T5 checks 121 minutes and T7 ends at the start of B2. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** I hide the previous result whenever a form input changes. Submitting again displays the result for the edited session.

```diff
diff --git a/sis-06/code/form.mjs b/sis-06/code/form.mjs
index 46ecef2..2d2e702 100644
--- a/sis-06/code/form.mjs
+++ b/sis-06/code/form.mjs
@@ -1,6 +1,11 @@
 import { checkAvailability } from "./availability.mjs";

 const form = document.querySelector("#session");
+const resultPanel = document.getElementById("result");
+form.addEventListener("input", () => {
+  resultPanel.hidden = true;
+});
+
 form.addEventListener("submit", event => {
   event.preventDefault();
   const fields = form.elements;
@@ -13,5 +18,5 @@ form.addEventListener("submit", event => {
   for (const [field, value] of Object.entries(result)) {
     document.getElementById(field).textContent = String(value);
   }
-  document.getElementById("result").hidden = false;
+  resultPanel.hidden = false;
 });
```

I dispatched submit, input and submit events to the actual handler with a lightweight Node test harness. The columns show event, panel hidden, and stored reason code.

```text
submit false available
input true available
submit false overlap
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** I kept the invalid_time code and gave each validation failure its own message so I can tell which input to correct.

```diff
diff --git a/sis-06/code/availability.mjs b/sis-06/code/availability.mjs
index ab3bb2b..ae5b8fa 100644
--- a/sis-06/code/availability.mjs
+++ b/sis-06/code/availability.mjs
@@ -15,12 +15,13 @@ function minutesFromMidnight(time) {
 function validateTimes(start, now, durationMinutes) {
   const startMinutes = minutesFromMidnight(start);
   const nowMinutes = minutesFromMidnight(now);
-  if (startMinutes === null || nowMinutes === null ||
-      !Number.isInteger(durationMinutes) || durationMinutes <= 0) {
-    return null;
+  if (startMinutes === null) return { error: "Enter the start time in HH:MM format (00:00–23:59)." };
+  if (nowMinutes === null) return { error: "Enter the current time in HH:MM format (00:00–23:59)." };
+  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
+    return { error: "Enter a positive whole number of minutes." };
   }
   const endMinutes = startMinutes + durationMinutes;
-  if (endMinutes > 1440) return null;
+  if (endMinutes > 1440) return { error: "Choose a session that ends by midnight." };
   return { startMinutes, nowMinutes, endMinutes };
 }

@@ -30,9 +31,7 @@ function result(reasonCode, message) {

 export function checkAvailability({ start, now, durationMinutes, roomBlocked }) {
   const times = validateTimes(start, now, durationMinutes);
-  if (!times) {
-    return result("invalid_time", "Use HH:MM times and a positive whole number of minutes ending by midnight.");
-  }
+  if (times.error) return result("invalid_time", times.error);
   const { startMinutes, nowMinutes, endMinutes } = times;
   if (startMinutes <= nowMinutes) {
     return result("past_time", "Choose a start time later than the current time.");
```

I checked a malformed start, a malformed current time, zero minutes and an end after midnight, then reran the §5 inputs.

```text
invalid_time Enter the start time in HH:MM format (00:00–23:59).
invalid_time Enter the current time in HH:MM format (00:00–23:59).
invalid_time Enter a positive whole number of minutes.
invalid_time Choose a session that ends by midnight.
T1-T8: expected reason codes and Booleans passed
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The B1/B2 schedule, the availability formulas and the result a student relies on to choose a session. |
| Trust boundaries | A student supplies the requested time and room status. The local checker evaluates those values against a fixed schedule. After the sharing change, editing the live sheet requires permission beyond possession of the link. |
| Attack surfaces | The form fields, spreadsheet input cells, booking and formula cells, and the Google Drive sharing settings. |
| Likely misuse | Someone with edit permission could overwrite B1 or replace the result formula with TRUE. A student could then see an occupied room marked available. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | I traced form values through validation to the three result fields. | ok | A 10,000-character start and a duration of -1 both returned false and invalid_time. A later valid request returned true and available. |
| Injection or XSS | I inspected the form handler and its output assignments. | ok | `code/form.mjs:19` writes through textContent. Markup supplied as the start time was rejected by the decision function. |
| Permissions | I checked the local server binding and the worksheet protection in the export. | issue | The server binds to 127.0.0.1. The exported worksheet has no sheet protection, so someone editing the workbook can also overwrite bookings and formulas. |
| Public sharing | I reviewed General access for the live Google Sheet. | ok | I found that “Anyone with the link” had the Editor role. I removed that permission, so the link alone no longer grants edit access. |
| Secrets | I searched the application source and workbook XML for common credential markers. | ok | The search found no API key, password, access-token or private-key markers. The workbook package contained no external relationship targets. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | I inspect source to see how untrusted values reach an operation. | I followed start and duration through `form.mjs` and `availability.mjs` and searched the code for HTML insertion and dynamic evaluation. | The time parser checks length and format. The result is rendered as text. I found no HTML insertion or dynamic evaluation in this path. |
| DAST | I run the implementation with unusual inputs and observe its actual response. | I invoked the JavaScript decision function in Node.js with markup, a 10,000-character string and a negative duration, then ran T1 as a control. | All three invalid requests returned invalid_time and false. The control returned available and true. This run covered the decision function. |
| SCA | I identify third-party packages shipped by the application so their versions can be reviewed. | I inspected the module imports, the HTML entry point and the files in `code/`. | No third-party application dependencies. The page loads local modules, and the documented development server uses Python's standard library. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

I used an assistant that could read project files, run local tests and edit the workspace. The code review was read-only. At runtime the form sends its inputs to a local JavaScript function, and the workbook evaluates formulas. Neither implementation sends the student's text to a model. Project text pasted into a future AI review would reach the assistant as review material.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 20 | 8 |
| Implementation | 36 | 15 |
| Debugging | 19 | 10 |
| Testing | 9 | 8 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | I checked the JavaScript function in Node.js and recalculated the exported workbook locally. The Google Sheets screenshots also confirm T1 and T2 (§4.2 and §5). |
| Customization | I can give separate instructions for a malformed start, a malformed current time, a bad duration and an end after midnight. | B8 chooses the reason code. B9 looks up its message, so all invalid_time cases use the same advice. | The four JavaScript messages appear in the §6.4 re-test. The worksheet maps invalid_time to one entry in A13:B18. |
| Maintainability | The booking times appear in both the HTML schedule and the JavaScript array. I have to keep those copies in sync. | The overlap formula reads the same D2:F3 booking rows that I see on the sheet. | Finding #3 documents the duplicate in the code version. E10 references the displayed booking times in the workbook. |
| Security controls | The server binds to localhost and the form writes messages with textContent. | I removed link-based editing. Anyone editing a copy of the unprotected XLSX can still overwrite a formula. | §7.2 records the server binding, the output assignment and the difference between sharing permissions and worksheet protection. |
| Portability / versioning | I can run the browser version from a local Python server and review individual source changes in Git. | I can open the XLSX in Google Sheets. To inspect a formula change, I need to open or unpack the workbook. | The run command is in §3.2, the source diffs are in §6.3–6.4 and the workbook is in lowcode/. |
| Cost | The local version uses a browser and Python's standard library and requires no paid hosting. | I used the free Google account plan. | The command in §3.2 runs a local server. §4.1 records the Sheets plan. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I would keep the JavaScript version for Room A-101. Both versions passed all eight tests, and Google Sheets took me 41 minutes compared with 84 for JavaScript. I still prefer JavaScript because it is widely used for browser applications and I find it easier to trace and fix errors in the code. For example, I changed the validation function so that a student who enters 9:00 sees exactly which time field needs correction.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | After I changed the start time, the form still showed the result for the previous session (#1). A malformed start time and a session ending after midnight also produced the same generic advice (#2). |
| Fixes | I hide the old result as soon as an input changes. The next submission displays a fresh result. Each time-validation failure now gives a specific instruction while keeping the same invalid_time code. |
| Remaining limitations | The HTML displays B1 and B2 from one copy of the schedule, while the JavaScript checks another (#3). Updating just one copy could make the displayed times disagree with the availability result. |
| Residual security risks | The browser trusts the current time and room status I enter. Someone using the form can change either value and show a misleading availability result. The check is suitable for the fictional schedule used in this project. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

I would release the JavaScript version for the fictional Room A-101 schedule. It passed all eight test cases, including the overlap with B1 in T2 and the session ending exactly when B2 starts in T7. My release condition applies whenever I change the schedule: I will compare both booking intervals in the HTML and JavaScript, then rerun the overlap and boundary checks before publishing the change.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->


AI helped me connect the HTML button 'Check availability' to the checkAvailability function. Now the event listener receives the entered time and duration values, passes them to the function, and displays the result on the page.

One of the comments in the review, which required a separate check, concerned the behavior of the user interface when the entered time is changed, since the previous result might remain visible on the screen.

To check the logic in Google Sheets, I left the duration and room status unchanged and only changed the start time to check the app’s functionality and possible issues. With a duration of 60 minutes, the current time being 09:00, and the roomBlocked status set to “no,” the 11:30 slot fit perfectly between the existing bookings. However, moving the start time to 10:30 resulted in an overlap with booking B1, and the status message correctly indicated this specific conflict.

**Next improvement:** I will store B1 and B2 in one schedule and use it both to display the booking times and to check proposed sessions for overlaps.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-08 |
| Exact model | Astra 6 |
| Prompt (summary) | I asked for an HTML form connected to checkAvailability, two browser checks and a screenshot. |
| Output I used | I used the form, its submit handler and the screenshot of the conflict with B1. |
| Problems I found in it | After a successful check, editing the start time left the previous result visible until the next submission. |
| Changes I made | I updated the form handler to hide the result when an input changes and display it again after submission. |
| Verification sources | I compared the browser results for T1 and T2 with §2.3 and checked the edit-and-resubmit sequence in §6.3. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-08 |
| Exact model | Astra 6 |
| Prompt (summary) | I asked for a read-only review of the JavaScript code against §2.3 and T1–T8, covering five review areas. |
| Output I used | I used the review findings about stale results, generic feedback, duplicate booking data and missing test cases. |
| Problems I found in it | The review flagged the stale result from source inspection. It left the edit-and-resubmit behavior to be checked separately. |
| Changes I made | I investigated five findings in §6.2 and fixed the stale result and generic validation messages in §6.3–6.4. |
| Verification sources | I checked form.mjs and availability.mjs, compared the schedule with index.html, and reran the §5 inputs after the fixes. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 22 checks passed. |
