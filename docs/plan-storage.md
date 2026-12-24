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
│       ├── PLAN-20261110-feature.md            # contract the user approves
│       ├── PLAN-20261110-feature.progress.md   # implementation status, after approval
│       └── PLAN-20261110-feature.review.md     # code review / QA, only when requested
├── .claude/
│   └── plans/                         # optional generated link/read-only mirror
├── .gemini/
│   └── plans/                         # optional generated link/read-only mirror
├── .codex/
│   └── plans/                         # optional generated link/read-only mirror
└── src/
```

- `qark` is the **global/shared workflow specification**; it is not the home for project-specific plans.
- Each file has one job; do not repeat content between them, refer to IDs instead:

  | File | Holds | Created | Changes |
  | --- | --- | --- | --- |
  | `<plan-id>.md` | scope, design, criteria, edge cases, risks, tasks, test strategy | before approval | after approval, only via Revisions with user approval |
  | `<plan-id>.progress.md` | task status, checks, worktree, in-scope feedback, delivery gate | after approval | throughout implementation |
  | `<plan-id>.review.md` | review findings and cycles, QA results | when the user asks for review or QA | each review or QA round |
- One plan, one canonical path. Do **not** allow three agents to separately write three different copies.
- Each CLI adapter receives the same absolute resolved project path at runtime (derived from workspace; **not** hardcoded into Git).
- If the host insists on writing under its own plans directory, the adapter must reconcile/merge to canonical through Orchestrator before the plan is considered current. Prefer links over copies when practical.
- A required plan is project state and **should be committed to the target repository** (unless sensitive information makes a private location more appropriate). Do not create placeholder plans for Fast Path.
- Orchestrator is the single writer of all three files when a plan exists. Fast Path progress and evidence may be reported directly; specialists only return findings.
- Plan ID/version identifies all handoffs. Do not overwrite approved decisions silently.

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
