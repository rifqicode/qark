# Implementation Progress — [Feature Name]

> Plan: [<plan-id>.md](<plan-id>.md) · Plan version: [0.1] · Last updated: [date] · Owner: Orchestrator

**Location:** `.ai/plans/<plan-id>.progress.md`, created after plan approval. The Orchestrator is its only writer. Do not copy scope, design or criteria here; refer to plan IDs.

**Current state:** [One line: what is done, what is in progress]

**Next step:** [The next action, so another session or CLI can resume]

**Worktree:** [path, branch, base ref, link/copy lists as confirmed by the user, `check` result; or "none (user declined)". Created with `scripts/worktree.mjs`.]

## 1. Tasks

| Task ID | Work status | Verification | Evidence / blocker |
| --- | --- | --- | --- |
| RES-01 | TODO | NOT_RUN | — |
| IMP-01 | TODO | NOT_RUN | — |

**Work statuses:** TODO / IN_PROGRESS / BLOCKED / DONE / SKIPPED

**Verification statuses:** NOT_RUN / PASS / FAIL / BLOCKED

`DONE` is **not** equivalent to `PASS`.

## 2. Checks executed

| Test ID / check | Exact command | Result | Ref |
| --- | --- | --- | --- |
| T-01 | [command] | NOT_RUN | — |

## 3. User feedback

> One row per round of feedback within the approved scope. Feedback that changes the contract goes in plan §8 and waits for approval.

| Round | Feedback | Change made | Status |
| --- | --- | --- | --- |
| — | — | — | — |

## 4. Integration & delivery gate

- [ ] Agent work integrated without unresolved edit conflicts
- [ ] Required lint/typecheck/build/tests executed and results captured
- [ ] Code review completed on the integrated ref if requested, otherwise reported as NOT_RUN
- [ ] No unresolved CRITICAL/HIGH findings from a requested code review
- [ ] QA performed on the combined testable state if requested, otherwise reported as NOT_RUN; gaps are explicitly BLOCKED/NOT_RUN
- [ ] High-impact defects addressed or explicitly accepted by user
- [ ] Scope changes and significant design deviations approved
- [ ] Final summary includes changed modules, evidence, open risks and decisions

**Final disposition:** NOT_READY / READY_FOR_REVIEW / APPROVED_BY_USER

**Release/deployment authorization:** Separate explicit permission when applicable.
