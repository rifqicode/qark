# Technical Implementation Plan — [Feature Name]

> Template v1.1 · Status: DRAFT / APPROVED · Plan ID: PLAN-YYYYMMDD-001 · Version: 0.1 · Owner: Orchestrator

**Location:** the **target project's** `.ai/plans/<plan-id>.md`, never this skills repository. This file is the contract the user approves; progress and review live in separate files. See [Plan Storage](../docs/plan-storage.md).

**Adaptive:** Trim sections for small scope, but never remove §4.1 (edge cases). Do not invent file paths, tests, or verification results.

## 1. Overview

**Problem:** [What is happening / missing?]

**Target outcome:** [Observable expected behavior]

**Scope:** [In scope]

**Non-goals:** [What a reasonable engineer might add but we will not: generic framework, flag, retry library, extra endpoint. — Why: the Coder and Reviewer check the diff against this list.]

**Constraints:** [Security, backward compatibility, cost, deadline]

## 2. Existing system & research

> Researcher provides file/symbol references for inspected facts. If not verified, explicitly state assumptions.

| Area | Verified finding / source | Impact |
| --- | --- | --- |
| [Module / flow] | [Path, symbol, branch/ref] | [Constraint or reuse] |

**Grill Me checkpoints:** [Intake and post-research readiness confidence NN% (heuristic), five dimension scores, question-by-question decisions, blockers/resolutions, or why skipped. Confidence is requirement coverage, not a probability or approval.]

## 3. Technical design & decisions

**Proposed approach:** [Solution and rationale]

**Data / control flow:** [Describe or include Mermaid diagram if useful]

**Contracts affected:** [API, schema, states, event formats or N/A]

**Rollout & rollback:** [Deploy order (e.g. migration, then consumer, then producer), compatibility while old and new versions run together, and how to undo it, including data already written; or N/A: reason. — Why: a migration or event change that cannot be undone must be known before approval.]

**Simplest option considered:** [The smallest change that could meet the acceptance criteria. If not chosen, name the criterion it fails. Any new abstraction, dependency or file must be listed here. — Why: complexity must justify itself against the minimum.]

| Decision | Status | Rationale |
| --- | --- | --- |
| [Design choice] | PROPOSED / APPROVED | [Why] |

## 4. Acceptance criteria

| ID | Behavior | Priority |
| --- | --- | --- |
| AC-01 | Given [precondition], when [action], then [observable outcome] | MUST |
| AC-02 | Given [failure/boundary], when [action], then [safe outcome] | MUST |

### 4.1 Edge cases & failure modes

> Every row is answered: `Y` with expected behavior and a test, or `N/A` with a reason. A blank row is a plan defect. — Why: a skipped case becomes visible instead of silent. Detail: [backend-qa](../docs/backend-qa.md).

| ID | Case | Applies | Expected behavior | Test |
| --- | --- | --- | --- | --- |
| EC-01 | nil / empty / missing input | Y / N/A: reason | [ ] | T-xx |
| EC-02 | duplicates (same request or event twice) | | | |
| EC-03 | out-of-order messages | | | |
| EC-04 | retries (caller, consumer, vendor) | | | |
| EC-05 | idempotency (key, dedupe, replay) | | | |
| EC-06 | partial failure (step N of M fails) | | | |
| EC-07 | rollback / compensation | | | |
| EC-08 | timeouts (slow or no response) | | | |
| EC-09 | concurrency (parallel writers, locking) | | | |
| EC-10 | rounding / precision / currency | | | |

## 5. Risks, blockers & open questions

> Read before approving. An open question that changes the design blocks approval.

| ID | Scenario | Impact | Mitigation / verification | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| R-01 | [Risk] | [Consequence] | [Mitigation and test] | [Agent] | OPEN |

## 6. Tasks

> Task definitions only. Live status, evidence and worktree go in the [progress file](<plan-id>.progress.md); review and QA results go in the [review file](<plan-id>.review.md).

| Task ID | Owner | Deliverable | Dependencies | Criteria |
| --- | --- | --- | --- | --- |
| RES-01 | Researcher | Verify existing architecture | — | — |
| IMP-01 | Coder | Implement scoped change with its automated tests | RES-01 | AC-01, AC-02 |
| IMP-02 | Coder (test-only) | Independent tests from criteria; high-risk areas only, otherwise delete this row | Stable contract | AC-01, AC-02 |

Code review and QA are not plan tasks: they run only when the user asks, and plan approval does not start them.

## 7. Test strategy — Coder

| Test ID | AC / EC | Scenario and expected result | Layer |
| --- | --- | --- | --- |
| T-01 | AC-01 | Happy path [expected result] | Unit / Integration |
| T-02 | AC-02, EC-xx | Relevant edge/failure path [expected result] | Unit / Integration / E2E |

Every AC and every EC row marked `Y` in §4.1 appears in at least one test row, or is listed as a gap.

**Coverage gaps:** [If any]

## 8. Revisions

> Only changes to this contract after approval: scope, design, contracts, criteria or an Impact Gate area. Bump the plan version; the change stays `PENDING` and is not implemented until the user approves it. Feedback within the approved scope goes in the progress file instead.

| Version | Reason | Change (tasks, AC, EC affected) | Approval |
| --- | --- | --- | --- |
| — | — | — | PENDING / APPROVED |
