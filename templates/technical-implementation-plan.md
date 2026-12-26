# [Feature Name]

> **Ticket:** [PAY-123 or none] · **Version:** v1 · **Status:** DRAFT
> **Branch:** [feat/PAY-123-short-summary] → **Target:** [main]
> **Now:** [current state] · **Next:** [next action]
> **Worktree:** [path, links/copies, check result; or none]

<!--
Template v2. Location: <target project>/.ai/plans/<plan-name>.md (see Plan Storage).
One file per piece of work: plan, progress, review and QA. It is the source of truth.

  DRAFT ──► APPROVED ──► IN_PROGRESS ──► READY ──────► DONE
  write §1-6  user ok    update §5-6     checks         user accepts
                                         reported

Anything changes after approval? Update this file first, then the code.
  status, evidence, test result, review/QA,
  header Status/Now/Next/Worktree   ──► just update
  anything else                     ──► PENDING row in §8 ──► user approves ──► edit, bump version
  (a user instruction that states the exact change counts as approval)

Write it so another agent cannot guess differently:
  - One decision per point. "A or B" is an open question in §4, not a design.
  - No "etc.", "as needed", "if necessary", "properly" or "handle errors".
  - Name exact paths, symbols, fields, types, status codes and error values.
  - Unverified beliefs are assumptions in §4. One that affects behavior or a contract
    needs the user's confirmation before approval.

Keep it short. Never invent paths, tests or results.
-->

## 1. Summary

- **Problem:** [what is happening or missing]
- **Outcome:** [observable expected behavior]
- **Scope:** [in scope]
- **Non-goals:** [what we will not build, even if it looks reasonable]
- **Constraints:** [security, compatibility, cost, deadline; or none]

## 2. Design

<!-- A plain-text diagram is required: before/after, request flow or state machine. -->

```text
Before:  Client ──► API ──► DB

After:   Client ──► API ──► Queue ──► Worker ──► DB
                     │
                     └─ duplicate? ──► return existing result
```

- **Existing code:** [path:symbol, verified finding; label assumptions]
- **Approach:** [what and why]
- **Simplest option considered:** [the smallest change that could work; if not chosen, which AC it fails. List every new abstraction, dependency or file.]
- **Contracts affected:** [exact field names, types, states, status codes or error values; or N/A]
- **Rollout & rollback:** [deploy order, old/new compatibility, how to undo including written data; or N/A: reason]
- **Grill Me:** [readiness NN% (heuristic) and key decisions; or why skipped]

## 3. Acceptance criteria & edge cases

<!--
Answer all ten edge cases: a row below when it applies, otherwise list it under N/A with a reason.
Start each EC row or N/A entry with its category name below, so readers need not decode the ID.
EC-01 empty/missing input   EC-02 duplicates          EC-03 out-of-order    EC-04 retries
EC-05 idempotency           EC-06 partial failure     EC-07 rollback        EC-08 timeouts
EC-09 concurrency           EC-10 rounding/currency
-->

| ID | Case (given / when) | Expected |
| --- | --- | --- |
| AC-01 | [precondition, action] | [observable outcome] |
| EC-02 | Duplicates: [same request twice] | [safe outcome] |

**N/A:** [EC-ID category: reason]

## 4. Risks & open questions

- **R-01:** [risk] → [mitigation and how it is verified]
- **A-01:** [assumption] → affects behavior or a contract: yes / no · confirmed: yes / no
- **Q-01:** [question; an open question that changes the design blocks approval]

## 5. Tasks

<!--
Do not ask for approval while any task lacks Files, Steps or Done when.
Files: full path, symbol, and (new) or (modify). A folder is not enough.
Steps: each one names the condition and the resulting behavior.
Done when: a test ID or command plus its expected result.
-->

| ID | Task | Covers | Depends on | Status | Evidence / blocker |
| --- | --- | --- | --- | --- | --- |
| IMP-01 | [short title] | AC-01, EC-02 | - | TODO | |

Status: TODO / IN_PROGRESS / BLOCKED / DONE / SKIPPED. `DONE` is not `PASS`.

### IMP-01: [short title]

- **Owner:** Coder
- **Files:** `[path]` → `[symbol]` (new / modify)
- **Steps:**
  1. [when this condition, do this behavior; not a copy of the code]
  2. [next step, including the tests to add]
- **Watch out:** [transaction, ordering, compatibility; or none]
- **Done when:** [test ID or command + expected result, e.g. T-01 PASS]

## 6. Tests

<!--
Every AC and every EC row in §3 appears here, or under Coverage gaps.
Fill Command from the project's own files before approval; if none exists, write "none found".
-->

| ID | Covers | Scenario and expected result | Layer | Command | Result |
| --- | --- | --- | --- | --- | --- |
| T-01 | AC-01 | [happy path] | Unit / Integration | | NOT_RUN |
| T-02 | EC-02 | [failure path] | Unit / Integration | | NOT_RUN |

Result: NOT_RUN / PASS / FAIL / BLOCKED. **Coverage gaps:** [or none]

## 7. Review & QA

Code review and QA run only when the user asks; plan approval does not start them.

```text
checks done ──► report ──► user asks? ──► review ──► QA
                               │            │
                               no        CRITICAL/HIGH ──► fix ──► re-review (max 2 cycles)
                               ▼
                            NOT_RUN
```

- **Code review:** NOT_RUN · **Review cycles used:** 0/2 · **Ref:** [commit or branch]
- **QA:** NOT_RUN · **Environment / ref:** [target] · **Tools:** [actually available]

| ID | Severity | Finding or QA scenario | Result | Evidence |
| --- | --- | --- | --- | --- |

## 8. Changes after approval

<!-- Short history only; §1-6 always show the current approved version. -->

None

<!--
| Version | Change | Reason | Approval |
| --- | --- | --- | --- |
| v1 | [change the user stated exactly] | [why] | APPROVED (user instruction) |
| v2 | [scope/design/AC change] | [why] | PENDING / APPROVED |
-->
