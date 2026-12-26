# Plan Storage & Cross-CLI Portability (v0.1)

> Status: Proposed architecture. Host adapters and synchronization tooling are **not yet implemented**.

## Goal

Materially impactful implementation requires one persistent Technical Implementation Plan Markdown file in the target project. Fast Path changes and read-only requests do not require one. Switching between Codex, Gemini, and Claude must not create divergent task status or architecture decisions.

## Canonical location (recommended)

When the Impact Gate requires a plan, use the **target project root**:

```text
example-project/
├── .ai/
│   └── plans/
│       ├── PAY-123-export-order-csv.md   # with a ticket
│       └── fix-login-timeout.md          # without a ticket
├── .claude/
│   └── plans/                         # optional generated link/read-only mirror
├── .gemini/
│   └── plans/                         # optional generated link/read-only mirror
├── .codex/
│   └── plans/                         # optional generated link/read-only mirror
└── src/
```

- `qark` is the **global/shared workflow specification**; it is not the home for project-specific plans.
- **One file per piece of work** ([template](../templates/technical-implementation-plan.md)): scope, design, criteria, tasks, status, checks, review, QA and changes. No companion files.
- **Name:** `<plan-name>` is `<TICKET-ID>-<short-summary>` (`PAY-123-export-order-csv`), or `<short-summary>` without a ticket. Take the ticket ID from the user's request, never invent one. The same ticket continues in the same file; make the summary more specific if the name is taken.
- The same name is used for the work branch (`feat/<plan-name>` or `fix/<plan-name>`, unless the repo has its own convention), the worktree (lowercase) and `.ai/runs/<plan-name>/`.
- **Source of truth:** update the plan first, then the code. Sections 1-6 always show the current approved version; section 8 keeps the short history.

  ```text
  change needed ──► status, evidence, results, review/QA, progress header? ── yes ──► update
                                       │
                                       no ──► PENDING in §8 ──► user approves ──► update plan ──► change code
  ```

- **Locked after approval:** everything except status, evidence, test results, review/QA and the header's Status, Now, Next and Worktree. That includes task Files, Steps, Done when and tests. A user instruction that states the exact change counts as approval and is still recorded in section 8.
- One plan, one canonical path. Do **not** allow three agents to separately write three different copies.
- Each CLI adapter receives the same absolute resolved project path at runtime (derived from workspace; **not** hardcoded into Git).
- If the host insists on writing under its own plans directory, the adapter must reconcile/merge to canonical through Orchestrator before the plan is considered current. Prefer links over copies when practical.
- A required plan is project state and **should be committed to the target repository** (unless sensitive information makes a private location more appropriate). Do not create placeholder plans for Fast Path.
- Orchestrator is the single writer of the plan file and re-reads it before each update. Fast Path progress and evidence may be reported directly; specialists only return findings.
- Plan name and version identify all handoffs. Do not overwrite approved decisions silently.

## If per-CLI root storage is mandatory

A future adapter can expose:
- `.claude/plans/<id>.md`
- `.gemini/plans/<id>.md`
- `.codex/plans/<id>.md`

These must be views of the same canonical document (symlinks when supported, generated copies with conflict detection otherwise), **not independent editable sources**.

## Worktree config (local)

Planned work may run in a git worktree created by `scripts/worktree.mjs` (default path `<repo>.worktrees/<slug>`, outside the repo). Per-project settings live in `.ai/worktree.json` (`link`, `copy`, `postCreate`). This file is **local**: the script adds it, and every linked/copied entry, to `.git/info/exclude`, so nothing appears as untracked and nothing is committed. `link` entries are symlinked from the main checkout (no second install); `copy` entries (e.g. `.env`) are copied once. `postCreate` runs shell commands from this local file only.

## Open implementation checks

1. Host-specific native plan locations/permissions for installed CLI versions.
2. Windows / Unix link behavior and non-link fallback.
3. Version/conflict detection for generated mirrors.
