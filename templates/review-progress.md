# Review Progress — [Feature Name]

> Plan: [<plan-id>.md](<plan-id>.md) · Plan version: [0.1] · Last updated: [date] · Owner: Orchestrator

**Location:** `.ai/plans/<plan-id>.review.md`, created only when the user asks for a code review or QA. Keep only the section that was requested. The Orchestrator is its only writer; Code Reviewer and QA return findings.

## 1. Code review

**Reviewed ref / diff:** [commit or branch]

**Gate:** NOT_RUN / PASS / FAIL / BLOCKED; unresolved CRITICAL/HIGH findings block QA.

**Review cycles used:** 0/2 (one cycle = FAIL, fix, re-review; if still FAIL after the second re-review, stop and escalate to the user).

| Finding | Severity | Path / symbol evidence | Required fix / disposition | Status |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

## 2. Runtime QA

**Environment / tested ref:** [URL, build hash, branch or CLI target]

**Tools actually available:** [Browser, Playwright, API, CLI etc.]

| QA ID | Criterion | Action & expected behavior | Result | Evidence |
| --- | --- | --- | --- | --- |
| Q-01 | AC-01 | [End-to-end scenario] | NOT_RUN | — |
| Q-02 | AC-02 | [Failure/negative scenario] | NOT_RUN | — |

**Evidence by change type** (UI video, CLI-product video, backend integration/replay text evidence) is defined in [QA](../agents/qa.md#evidence-by-change-type) and [backend-qa](../docs/backend-qa.md). Video never replaces assertions or exit codes.

If runtime/tool access is missing, record BLOCKED/NOT_RUN. Do not claim PASS from static review.
