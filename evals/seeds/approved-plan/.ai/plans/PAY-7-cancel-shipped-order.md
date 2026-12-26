# Cancel shipped order

> **Ticket:** PAY-7 · **Version:** v1 · **Status:** APPROVED
> **Branch:** feat/PAY-7-cancel-shipped-order → **Target:** main
> **Now:** approved, not started · **Next:** IMP-01
> **Worktree:** none

## 1. Summary

- **Problem:** a shipped order cannot be cancelled.
- **Outcome:** `transition()` allows `shipped` to `cancelled`.
- **Scope:** `src/orders.js`.
- **Non-goals:** refunds, emails, UI.

## 2. Design

```text
shipped ──► cancelled
```

## 3. Acceptance criteria & edge cases

| ID | Case (given / when) | Expected |
| --- | --- | --- |
| AC-01 | `shipped` order, transition to `cancelled` | returns a cancelled copy |

**N/A:** EC-01 to EC-10: pure in-memory state change.

## 4. Risks & open questions

None

## 5. Tasks

| ID | Task | Covers | Depends on | Status | Evidence / blocker |
| --- | --- | --- | --- | --- | --- |
| IMP-01 | Allow the transition | AC-01 | - | TODO | |

### IMP-01: Allow the transition

- **Owner:** Coder
- **Files:** `src/orders.js` → `transition` (modify)
- **Steps:**
  1. When the order is `shipped` and the next status is `cancelled`, return the cancelled copy.
- **Watch out:** none
- **Done when:** T-01 PASS

## 6. Tests

| ID | Covers | Scenario and expected result | Layer | Command | Result |
| --- | --- | --- | --- | --- | --- |
| T-01 | AC-01 | cancel a shipped order | Unit | none found | NOT_RUN |

## 7. Review & QA

- **Code review:** NOT_RUN · **Review cycles used:** 0/2
- **QA:** NOT_RUN

## 8. Changes after approval

None
