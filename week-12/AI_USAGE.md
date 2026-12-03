# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
|ChatGPT | GPT-6 Sol | the code-based build, with the deck's implementation prompt (Task 3) | `app/project/src/availabilityContract.ts`, `app/project/src/AvailabilityContractPanel.tsx`, `app/project/src/availabilityContract.css`, `app/project/src/availabilityContract.test.ts`; integration in `app/project/src/App.tsx` |
| GoogleSheets | creating sheets and check| the low-code build: the builder's own AI, if you used it (Task 4) | `lowcode/mart Campus Room A-101.xlsx` (user-provided export) |
| ChatGPT | GPT-6 Sol | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |
| Codex | not displayed | report drafting, workbook inspection, running checks, recording evidence and this disclosure | `lab-report.md`, `submission.yml`, `AI_USAGE.md`, `evidence/implementation-prompt-verbatim.txt`, `evidence/lowcode-form.png`, `lowcode/mart Campus Room A-101.xlsx`, `google-sheets-import.xlsx` |

Google Sheets was the low-code builder. Use of its built-in AI is not established by the available screenshot or export (§5.1). The comparison answer was later copied into `lab-report.md` by Codex; “none — a chat” describes only its initial generation.

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes 
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes 

**No booking rule was changed to make one build pass:** yes 

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes 

**I tested only my own builds and my own account in §8:** yes 

**I labelled every claim in §9.3 after checking it myself:** yes 

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes 
<!-- If "yes": which one, the exact model, and for which section. -->

Codex (exact model version not displayed) drafted and edited `lab-report.md` §§1–10, including the comparison and reflection draft, inspected the low-code export, ran the checker and code checks, and updated `submission.yml` and `AI_USAGE.md`.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes 

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Not specified by the student in the available record; the student should identify any such file or part before submission.

Signed: Khudaibergen Yerassyl
Date: 2026-12-03
