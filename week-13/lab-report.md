# Week 13 — Lab report

**Name:** Khudaibergen Yerassyl
**Group:** Monday 16:00-19:00
**Date:** 2026-12-09

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 10d47b3 |
| Stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Test command | `npx vitest run` from `week-13/app/project` |
| My GitHub username | Yerassy11 |
| My reviewer's GitHub username (reviews my PR) | ZhagiparIIDidar |
| The classmate whose PR I review (GitHub username) | ZhagiparIIDidar |
| AI chat for Parts 7–8 (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | Astra-6 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | From the repository root, `cd week-13/app/project`, then `npm ci`. |
| Test command in `app/README.md` | `npx vitest run` from `week-13/app/project`. |
| What `app/.gitignore` excludes | node_modules/, dist/, coverage/, .env and .env.* (except .env.example), .venv/, __pycache__/ and *.pyc. |

Baseline `10d47b3` contains the original application and .gitignore. I added app/README.md afterwards while completing this section.

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:4:.env   week-13/app/.env
week-13/app/.gitignore:1:node_modules/	week-13/app/project/node_modules/
week-13/app/.gitignore:2:dist/	week-13/app/project/dist/
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
PS C:\Users\Acer\Desktop\SE\week-13\app\project> npx vitest run
23:41:03 [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
23:41:03 [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 C:/Users/Acer/Desktop/SE/week-13/app/project


 Test Files  3 passed (3)
      Tests  56 passed (56)
   Start at  23:41:03
   Duration  379ms (transform 231ms, setup 0ms, import 315ms, tests 46ms, environment 0ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #18 | #19 |
| Title | Improve feedback for duration over 120 minutes | Add regression test for 121-minute validation feedback |
| Current behaviour | For Room A-101 at 11:30 for 121 minutes, the result is `too_long` with “A booking can last at most 120 minutes.” The message omits the entered duration and corrective action. | The existing tests check the duration rule, but do not assert the required 121-minute feedback. |
| Expected behaviour | The message names the 120-minute limit and the entered 121 minutes, and asks for a shorter duration. The reason code remains `too_long`, with the same availability decision and bookings. | A regression test checks `too_long` and a message mentioning 120 for the 121-minute request. Exactly 120 minutes remains `available`, and bookings stay unchanged. |
| Acceptance criteria | AC2: duration greater than 0 and at most 120 minutes. AC6: understandable feedback. C3 displays the improved message. C1, C2 and C4–C7 retain their behaviour. | AC2: maximum duration of 120 minutes. AC6: the rejection explains the limit. C3 rejects 121 minutes with clear feedback. C2 permits exactly 120 minutes. |
| Owner (assignee) | Yerassy11 | Yerassy11 |
| Labels | enhancement | test |
| Status (board column or open / closed) | Open | Open |
| Linked to | #19 links to this issue through “Related to #18”. | #18, through “Related to #18” in the issue body. |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

`evidence/issues.png` shows the GitHub “Assigned to me” issue list with two open issues in Yerassy11/se-practice. Issue #18 has the enhancement label, and issue #19 has the test label. Both issues are assigned to me.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at cc49d30, after baseline 10d47b3 and the issue documentation commit |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 05a9615 | Explain duration limit and corrective action (#18) | #18 |
| ccf9d09 | Add C3 feedback regression and C2 boundary tests (#19) | #19 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| project/src/availabilityContract.ts | I changed the too_long message to include the entered duration, the 120-minute limit and corrective advice. | #18 |
| project/src/availabilityContract.test.ts | I added C3 assertions for the code, Boolean and message, plus C2 for an available 120-minute session at 11:30. | #19 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | You requested 121 minutes. The maximum is 120 minutes. Please choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | start 11:30, duration 0 | `invalid_time` | `invalid_time`; Enter valid HH:MM times and a positive whole-minute duration that ends by 24:00. | `invalid_time`; Enter valid HH:MM times and a positive whole-minute duration that ends by 24:00. | PASS |
| C2 | start 11:30, duration 120 | `available` | `available`; Room A-101 is available 11:30-13:30. | `available`; Room A-101 is available 11:30-13:30. | PASS |
| C3 | start 11:30, duration 121 | `too_long`; the new message names 120 and 121 and asks for a shorter duration. | `too_long`; A booking can last at most 120 minutes. | `too_long`; You requested 121 minutes. The maximum is 120 minutes. Please choose 120 minutes or less. | PASS |
| C4 | start 10:30, duration 60 | `overlap` | `overlap`; Overlaps the booking 10:00-11:00. | `overlap`; Overlaps the booking 10:00-11:00. | PASS |
| C5 | start 11:30, duration 60, blocked yes | `room_blocked` | `room_blocked`; Room A-101 is blocked. | `room_blocked`; Room A-101 is blocked. | PASS |
| C6 | start 13:00, duration 60 | `available` | `available`; Room A-101 is available 13:00-14:00. | `available`; Room A-101 is available 13:00-14:00. | PASS |
| C7 | After C1–C6 | `unchanged`; B1 10:00–11:00 and B2 14:00–15:00 | `unchanged`; exactly B1 10:00–11:00 and B2 14:00–15:00 | `unchanged`; exactly B1 10:00–11:00 and B2 14:00–15:00 | PASS |

For C1–C6 I used Room A-101 and now = 09:00, with blocked = no except in C5. Before refers to baseline `10d47b3`; after refers to `ccf9d09` on `fix/duration-feedback`.

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`app/project/src/availabilityContract.test.ts` — "C3 explains the limit, requested duration and corrective action for 121 minutes".

The test command and its **real** output on the branch:

```text
PS C:\Users\Acer\Desktop\SE\week-13\app\project> npx vitest run
00:12:06 [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
00:12:06 [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 C:/Users/Acer/Desktop/SE/week-13/app/project


 Test Files  3 passed (3)
      Tests  58 passed (58)
   Start at  00:12:06
   Duration  500ms (transform 250ms, setup 0ms, import 351ms, tests 47ms, environment 0ms)

```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

Both screenshots show Room A-101 at 11:30 for 121 minutes, with now set to 09:00 and room blocking disabled. In `evidence/before.png`, the result is too_long with “A booking can last at most 120 minutes.” In `evidence/after.png`, the code is still too_long, and the message reads “You requested 121 minutes. The maximum is 120 minutes. Please choose 120 minutes or less.” Both screenshots show B1 10:00–11:00 and B2 14:00–15:00.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | |
| Base ← compare | |
| Title | |
| Issues linked | |

The description as it stands on GitHub, pasted:

```text
(paste here)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | |
| Allowed files | |
| Allowed commands | |
| Runtime limit | |
| Sandbox | |
| Forbidden | |
| Must return | |
| Human approval | |
| Rollback | |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | | |
| Diff is focused; no secrets or unrelated changes | | |
| Required tests pass and evidence is visible | | |
| Reviewer questions are answered | | |
| Human reviewer approves before merge | | |

**Decision:** MERGED / NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
(paste here)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | |
| Branch | |
| Commit IDs | |
| Pull request | |
| Reviewer | |
| Test result | |
| Final merge status | |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
