# Qark

An impact-aware AI development workflow for **Claude Code, Codex, and Antigravity**.

Qark is a set of instructions (a skill plus role specs), not an app or a runtime. Small safe edits go straight through, risky changes get a plan you approve first, and nothing is called "tested" unless it was actually run.

## Install

Qark activates on ordinary development requests; you don't need to say "qark".

| Host | Install |
| --- | --- |
| **Claude Code** | `/plugin install qark --marketplace rifqicode/qark` (or `claude plugin marketplace add rifqicode/qark`, then `claude plugin install qark@qark`). Local checkout: `claude --plugin-dir ./qark` |
| **Codex** | `npx skills add rifqicode/qark --skill qark -g -a codex -y` |
| **Antigravity** | `agy plugin install https://github.com/rifqicode/qark` |

Try: *"add an endpoint that changes an order's status"*. Qark should ask questions and write a plan before touching code. For a tiny wording fix it should just make the change.

More: [installation](docs/installation.md), [auto-activation](docs/auto-activation.md).

## How it works

```mermaid
flowchart TD
    U[Your request] --> O[Orchestrator: intent and impact]
    O -->|Isolated, low risk| F[Fast Path: direct change]
    O -->|Unclear or a bug| R[Researcher: evidence first]
    O -->|Material impact| GI[Grill Me: clarify requirement]
    R --> G{Material impact?}
    G -->|No| F
    G -->|Yes| GR[Grill Me: challenge findings]
    GR --> P
    GI --> P[Technical Plan + your approval]
    P --> C[Coder: code + tests]
    C --> V[Automated checks]
    F --> V
    V --> X[Report with evidence]
    X -.->|You ask for review| CR[Code Reviewer: read-only gate]
    X -.->|You ask for QA| Q[QA: real behavior + video evidence]
    CR -->|Critical/high: fix and re-review| C
    CR -->|PASS| X
    Q --> X
```

- **Fast Path:** explicit, isolated, reversible, low impact (typo, wording, presentation-only UI). Change and run proportionate checks. No plan.
- **Research:** unclear impact, or a bug or failing test. Read-only, evidence first, then re-decide.
- **Impact Gate:** business rules, data integrity, security, API/schema contracts, integrations, or architecture. Grill Me, then a plan in `<your-project>/.ai/plans/`, then **your approval** before implementation. Qark asks the target branch before writing the plan and names the work branch in the plan.

Code review and QA run **only when you ask** (e.g. *"review it"*, *"run QA"*, or *"implement, then review and QA"* up front). Otherwise Qark stops after automated checks and reports both as `NOT_RUN`.

Discussing or planning is never permission to edit.

## The team

| Role | Job |
| --- | --- |
| [**Orchestrator**](agents/orchestrator.md) | Talks to you, owns the plan, delegates, writes the final report. |
| [**Researcher**](agents/researcher.md) | Read-only investigation with file and symbol evidence. |
| [**Coder**](agents/coder.md) | Implements the approved scope and its tests. |
| [**Code Reviewer**](agents/code-reviewer.md) | On request: read-only review of the diff against the goal. Max 2 fix cycles, then escalates to you. |
| [**QA**](agents/qa.md) | On request: verifies real behavior independently of the Coder's claims. |

Call one directly in Claude Code by name, e.g. *"use qark:code-reviewer on this diff"*. Subagents share no context, so include the goal and non-goals in the prompt. Shared rules: [SKILL.md](SKILL.md), [handoff](docs/agent-handoff-and-execution.md).

## Optional features

- **Worktrees:** after plan approval Qark asks whether to work in a git worktree; `node_modules` and similar are symlinked, `.env` is copied. [Details](docs/plan-storage.md#worktree-config-local).
- **QA video:** before/after video for UI changes and a recorded run for CLI changes, via Playwright. Setup is opt-in and QA asks before installing. [Details](integrations/README.md).
- **Integrations:** `systematic-debugging`, `qa-video`, `caveman`, `rtk`. Never installed automatically; run `/qark-int-setup` or `node integrations/setup.mjs --dry-run`. [Details](integrations/README.md).

## Honest limits

- Qark is instruction packaging. Whether roles run as truly separate agents depends on your host's subagent support; otherwise they run sequentially, and Qark says so.
- Role and gate rules are followed by the model, not enforced by code. Review the evidence it reports.
- The QA video flow was exercised piece by piece; a full end-to-end run of a planned task is still worth doing in your own environment.

## Repository layout

```text
SKILL.md                  canonical workflow (single source of truth)
skills/qark/SKILL.md      native plugin entrypoint (thin router)
skills/qark-int-setup/    manual /qark-int-setup skill for optional integrations
agents/                   five role specs
docs/                     grill-me, handoff, plan storage, install, auto-activation
templates/                plan template, global bootstrap
integrations/             setup.mjs, qa-video/ recording scripts
hooks/                    Claude Code SessionStart routing hook
rules/AGENTS.md           Antigravity always-on rule
.claude-plugin/ .codex-plugin/ .antigravity-plugin/   host manifests
tests/                    smoke test for manifests, specs, scripts
evals/                    behavioral evals: does Qark activate and route correctly (model calls)
```

Your project gets only `.ai/plans/` (one `<ticket-id>-<short-summary>.md` per piece of work: plan, progress, review and QA; always current and worth committing) and `.ai/runs/` (QA videos and logs, normally kept out of git).

## Verify the repo

```bash
node tests/native-adapters-smoke.mjs     # static check of manifests, specs, hook, scripts
node evals/run.mjs --run --repeat 3      # behavioral evals, real model calls (cost + time)
```

The smoke test cannot prove a host actually invoked Qark; the [evals](evals/README.md) drive a real headless Claude Code session for that.
