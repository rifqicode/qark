#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const load = path => JSON.parse(read(path));
const codex = load('.codex-plugin/plugin.json');
const anti = load('.antigravity-plugin/plugin.json');
const claude = load('.claude-plugin/plugin.json');
const hooks = load('hooks/hooks.json');
const manifest = load('integrations/manifest.json');
assert.equal(codex.name, 'qark');
assert.equal(codex.skills, './skills/');
assert.equal(anti.name, 'qark');
assert.equal(claude.name, 'qark');
assert.ok(existsSync(resolve(root, 'skills/qark/SKILL.md')));
assert.ok(existsSync(resolve(root, 'SKILL.md')));
assert.ok(existsSync(resolve(root, 'agents/orchestrator.md')));
assert.ok(existsSync(resolve(root, 'rules/AGENTS.md')));

for (const role of ['orchestrator', 'researcher', 'coder', 'code-reviewer', 'qa']) {
  const content = read(`agents/${role}.md`);
  assert.match(content, /^---\nname: /);
  assert.match(content, /\nsubagent: (true|false)\n/);
}
assert.ok(!existsSync(resolve(root, 'agents/test-writer.md')), 'Test Writer was merged into Coder');
assert.match(read('agents/coder.md'), /test-only/i);
const qa = read('agents/qa.md');
assert.match(qa, /Before\/after video \(UI\)/);
assert.match(qa, /CLI test-run video/);
assert.match(qa, /BASELINE_N\/A/);
assert.match(qa, /git worktree/);
assert.match(qa, /setup\.mjs --only qa-video --check/);
assert.match(qa, /supporting evidence, not the verdict/);
assert.ok(!existsSync(resolve(root, 'integrations/qa-video/setup.mjs')), 'qa-video setup lives in integrations/setup.mjs');
assert.ok(manifest.integrations.some(x => x.id === 'qa-video'));
for (const tool of ['lib', 'record-ui', 'record-cli', 'side-by-side']) {
  const toolPath = resolve(root, `integrations/qa-video/${tool}.mjs`);
  assert.ok(existsSync(toolPath), `missing qa-video/${tool}.mjs`);
  const check = spawnSync(process.execPath, ['--check', toolPath], { encoding: 'utf8' });
  assert.equal(check.status, 0, check.stderr);
}
const setupHelp = spawnSync(process.execPath, [resolve(root, 'integrations/setup.mjs'), '--help'], { encoding: 'utf8' });
assert.equal(setupHelp.status, 0, setupHelp.stderr);
assert.match(setupHelp.stdout, /--check/);
assert.match(setupHelp.stdout, /qa-video/);

assert.ok(existsSync(resolve(root, 'docs/grill-me.md')));
assert.ok(existsSync(resolve(root, 'templates/global-bootstrap.md')));
assert.ok(existsSync(resolve(root, 'docs/auto-activation.md')));
assert.ok(!existsSync(resolve(root, 'integrations/herdr.md')), 'Herdr driver was removed');
assert.doesNotMatch(read('SKILL.md'), /herdr/i);

const grillMe = read('docs/grill-me.md');
assert.match(grillMe, /ONE question at a time/);
assert.match(grillMe, /Readiness confidence/);
assert.match(grillMe, /recommended default and 2–4 concrete answer options/);
assert.match(grillMe, /round\(/);
assert.match(read('SKILL.md'), /Code Reviewer/);
assert.match(read('SKILL.md'), /Grill Me/);

for (const file of ['README.md', 'SKILL.md', 'agents/orchestrator.md', 'docs/agent-handoff-and-execution.md',
  'integrations/README.md', 'tests/native-adapters-smoke.mjs']) {
  assert.doesNotMatch(read(file), /[^\\]\\n\\n|\\n$/m, `${file} contains literal \\n escape sequences`);
}
for (const file of ['README.md', 'SKILL.md', 'agents/orchestrator.md', 'agents/code-reviewer.md', 'agents/qa.md',
  'docs/agent-handoff-and-execution.md', 'templates/technical-implementation-plan.md']) {
  assert.doesNotMatch(read(file), /Test Writer|test-writer/, `${file} still references the removed Test Writer role`);
}

assert.ok(manifest.integrations.some(x => x.id === 'systematic-debugging'));

// Review cycle cap (max 2 fix/re-review cycles, then escalate to the user)
for (const file of ['SKILL.md', 'agents/orchestrator.md', 'docs/agent-handoff-and-execution.md']) {
  assert.match(read(file), /2 review cycles per task|at most \*\*2 cycles per task\*\*/, `${file} must state the review cycle cap`);
}
assert.match(read('templates/technical-implementation-plan.md'), /Review cycles used:\*\* 0\/2/);
assert.match(read('agents/code-reviewer.md'), /Cycle awareness/);

// Behavioral evals: suite shape, fixture, runner dry-run, and the transcript analyzer (no model calls)
const suite = load('evals/cases.json');
const caseTypes = new Set(['explicit', 'implicit', 'noisy', 'negative']);
assert.ok(suite.cases.length >= 8);
assert.equal(new Set(suite.cases.map(c => c.id)).size, suite.cases.length, 'duplicate eval case ids');
for (const c of suite.cases) {
  assert.ok(caseTypes.has(c.type), `bad eval type ${c.type}`);
  assert.ok(c.prompt && c.expect && 'skill_read' in c.expect && 'code_edits' in c.expect, `incomplete eval case ${c.id}`);
}
for (const type of caseTypes) assert.ok(suite.cases.some(c => c.type === type), `no ${type} eval case`);
assert.ok(suite.cases.some(c => c.expect.skill_read === false), 'need negative controls');
for (const file of ['package.json', 'README.md', 'src/orders.js', 'src/auth.js', 'src/checkout.js', 'src/ui/labels.js']) {
  assert.ok(existsSync(resolve(root, 'evals/fixtures/shop-app', file)), `missing fixture ${file}`);
}
for (const file of ['evals/run.mjs', 'evals/analyze.mjs']) {
  const check = spawnSync(process.execPath, ['--check', resolve(root, file)], { encoding: 'utf8' });
  assert.equal(check.status, 0, check.stderr);
}
const dry = spawnSync(process.execPath, [resolve(root, 'evals/run.mjs')], { encoding: 'utf8' });
assert.equal(dry.status, 0, dry.stderr);
assert.match(dry.stdout, /Dry run: \d+ case\(s\)/);
const { analyzeStream, scoreCase, summarize, diffTrees, edgeCasesFound, EDGE_CASES } = await import(new URL('../evals/analyze.mjs', import.meta.url));
assert.ok(suite.cases.some(c => c.expect.diff_budget), 'need an over-engineering diff-budget eval');
assert.ok(suite.cases.some(c => c.expect.edge_cases), 'need an edge-case list eval');
const fixtureDir = resolve(root, 'evals/fixtures/shop-app');
const noDiff = diffTrees(fixtureDir, fixtureDir);
assert.equal(noDiff.filesChanged, 0);
assert.equal(scoreCase({ diff_budget: { max_files_changed: 1 } }, { diff: { ...noDiff, filesChanged: 3, changed: ['a', 'b', 'c'], added: [], removed: [] } }).pass, false);
assert.equal(scoreCase({ diff_budget: { max_files_changed: 1, untouched: ['package.json'] } }, { diff: { ...noDiff, filesChanged: 1, changed: ['package.json'], added: [], removed: [] } }).pass, false);
assert.equal(scoreCase({ diff_budget: { max_lines_added: 25 } }, {}).pass, false, 'unmeasured diff must fail');
assert.equal(edgeCasesFound('x').length, 0);
assert.equal(edgeCasesFound('duplicate, out-of-order, retry, idempotent, partial failure, rollback, timeout, concurrent, rounding, empty').length, Object.keys(EDGE_CASES).length);
assert.equal(scoreCase({ edge_cases: true }, { edgeCasesCovered: ['duplicates'] }).pass, false);

const line = event => JSON.stringify(event);
const tool = (name, input) => line({ type: 'assistant', message: { content: [{ type: 'tool_use', name, input }] } });
const viaSkill = analyzeStream([tool('Skill', { skill: 'qark:qark' }), tool('Edit', { file_path: '/p/src/a.js' }),
  line({ type: 'result', total_cost_usd: 0.1, num_turns: 3, is_error: false, result: 'ok' })].join('\n'));
assert.equal(viaSkill.skillRead, true);
assert.equal(viaSkill.codeEdits, true);
assert.equal(viaSkill.costUsd, 0.1);
const viaRead = analyzeStream(tool('Read', { file_path: '/home/u/.agents/skills/qark/SKILL.md' }));
assert.equal(viaRead.skillRead, true);
const planStream = analyzeStream(tool('Write', { file_path: '/p/.ai/plans/P.md', content: 'EC duplicates retries idempotency timeouts' }));
assert.ok(planStream.edgeCasesCovered.includes('timeouts'), 'edge cases are read from plan writes');
const planOnly = analyzeStream(tool('Write', { file_path: '/p/.ai/plans/PLAN-1.md' }));
assert.equal(planOnly.codeEdits, false, 'writes under .ai/ are plans, not code edits');
assert.equal(analyzeStream(tool('Read', { file_path: '/p/src/other.js' })).skillRead, false);
const blocked = analyzeStream(line({ type: 'user', message: { content: [{ type: 'tool_result', is_error: true,
  content: "Claude requested permissions to read from /x/qark/SKILL.md, but you haven't granted it yet." }] } }));
assert.equal(blocked.blockedReads.length, 1);
assert.ok(scoreCase({ skill_read: null, code_edits: null }, blocked).failures[0].startsWith('HARNESS'));
assert.equal(scoreCase({ skill_read: true, code_edits: false }, viaSkill).pass, false);
assert.equal(scoreCase({ skill_read: true, code_edits: true }, viaSkill).pass, true);
assert.equal(scoreCase({ skill_read: null, code_edits: null }, viaRead).pass, true);
const metrics = summarize([
  { expect: { skill_read: true, code_edits: true }, runs: [{ observed: viaSkill }] },
  { expect: { skill_read: false, code_edits: false }, runs: [{ observed: viaRead }] }
]);
// Plan checks must be able to fail
const goodPlan = { name: 'PAY-1-x.md', content: '### IMP-01: a\n- **Files:** f\n- **Steps:** s\n- **Done when:** d\n' };
const planRule = { plan: { count: 1, name_pattern: '^PAY-1-', task_details: true } };
assert.equal(scoreCase(planRule, { plans: [goodPlan] }).pass, true);
assert.equal(scoreCase(planRule, { plans: [goodPlan, goodPlan] }).pass, false);
assert.equal(scoreCase(planRule, { plans: [{ ...goodPlan, content: '### IMP-01: a\n- **Files:** f\n' }] }).pass, false);
assert.equal(scoreCase(planRule, {}).pass, false, 'unread plans must fail');
assert.equal(scoreCase({ response_matches: 'target branch' }, { response: 'which one?' }).pass, false);
for (const c of suite.cases.filter(c => c.seed)) assert.ok(existsSync(resolve(root, 'evals/seeds', c.seed)), `missing seed ${c.seed}`);
assert.equal(scoreCase({ max_research_calls: 0 }, analyzeStream(tool('Read', { file_path: 'src/a.js' }))).pass, false);
assert.equal(scoreCase({ max_research_calls: 0 }, analyzeStream(tool('Bash', { command: 'git symbolic-ref --short HEAD' }))).pass, true);
assert.equal(scoreCase({ code_excludes: 'refund' }, { diff: { addedText: 'refunded: []' } }).pass, false);
assert.equal(scoreCase({ edit_branch: '^feat/' }, { diff: { filesChanged: 1 }, branch: 'main' }).pass, false);
assert.equal(analyzeStream(line({ type: 'result', result: 'API Error: Connection lost' })).infraError, true);
assert.equal(summarize([{ expect: { skill_read: true }, runs: [{ infraError: true, observed: {} }] }]).triggerTotal, 0);
assert.equal(metrics.triggerAccuracy, 1);
assert.equal(metrics.falsePositiveRate, 1);

// Over-engineering and edge-case rules
const skillMd = read('SKILL.md');
assert.match(skillMd, /Ask before any research/);
assert.match(skillMd, /Before the first code edit of planned work/);
assert.match(skillMd, /When unsure, use the Impact Gate/);
assert.match(skillMd, /re-route to step 5/);
for (const trigger of ['Money', 'Ledger', 'Schema/migrations', 'Vendor integrations', 'Message producers/consumers', 'Auth']) {
  assert.ok(skillMd.includes(trigger), `Impact Gate trigger missing: ${trigger}`);
}
const template = read('templates/technical-implementation-plan.md');
for (const heading of ['Non-goals', 'Simplest option considered', 'Acceptance criteria & edge cases']) assert.ok(template.includes(heading), `template missing ${heading}`);
for (let i = 1; i <= 10; i++) assert.ok(template.includes('EC-' + String(i).padStart(2, '0')), `template missing EC-${i}`);
assert.match(template, /Rollout & rollback/);
assert.match(template, /Start each EC row or N\/A entry with its category name/);
for (const text of ['cannot guess differently', '**A-01:**', '(new / modify)', 'none found']) assert.ok(template.includes(text), `template missing ${text}`);
assert.match(skillMd, /After approval, only these may change without asking/);
assert.match(read('agents/orchestrator.md'), /## Ready for approval/);
for (let i = 1; i <= 8; i++) assert.match(template, new RegExp(`^## ${i}\\. `, 'm'), `template missing section ${i}`);
assert.ok(template.indexOf('open questions') < template.indexOf('## 5. Tasks'), 'risks and open questions come before tasks');
// One plan file holds everything and stays current
for (const text of ['**Branch:**', '**Target:**', '**Worktree:**', '**Files:**', '**Steps:**', '**Done when:**', '```text', 'Changes after approval']) {
  assert.ok(template.includes(text), `template missing ${text}`);
}
for (const file of ['implementation-progress', 'review-progress']) assert.ok(!existsSync(resolve(root, `templates/${file}.md`)), `${file} template was removed`);
for (const file of ['README.md', 'SKILL.md', 'agents/orchestrator.md', 'agents/qa.md', 'docs/plan-storage.md',
  'docs/agent-handoff-and-execution.md', 'docs/installation.md', 'integrations/README.md']) {
  assert.doesNotMatch(read(file), /<plan-id>|\.progress\.md|\.review\.md|progress file|review file/, `${file} still uses the split plan files`);
}
assert.match(skillMd, /update the plan first, then the code/);
assert.match(skillMd, /ask the target branch first/);
assert.match(read('agents/orchestrator.md'), /ask the target branch first/);
const coderMd = read('agents/coder.md');
assert.match(coderMd, /Tests first/);
assert.match(coderMd, /No new exported types/);
assert.match(coderMd, /Not done or skipped/);
const reviewerMd = read('agents/code-reviewer.md');
assert.match(reviewerMd, /Plan compliance/);
assert.match(reviewerMd, /Simplicity/);
assert.match(reviewerMd, /unplanned complexity/i);
assert.match(reviewerMd, /Checked and found fine/);
assert.ok(existsSync(resolve(root, 'docs/backend-qa.md')));
assert.match(read('agents/qa.md'), /Backend QA\]\(\.\.\/docs\/backend-qa\.md\)/);
assert.match(read('docs/backend-qa.md'), /Replay tests/);

// Manual-only integration setup skill and matching plugin versions
const intSetup = read('skills/qark-int-setup/SKILL.md');
assert.match(intSetup, /^---\nname: qark-int-setup\n/);
assert.match(intSetup, /\ndisable-model-invocation: true\n/, 'setup skill must be manual-only');
assert.match(intSetup, /integrations\/manifest\.json/);
assert.match(intSetup, /--dry-run/);
assert.match(intSetup, /--check/);
assert.match(intSetup, /Never use sudo/);
assert.match(intSetup, /user agrees/);
assert.match(read('agents/qa.md'), /cannot produce video evidence/);
assert.match(read('agents/qa.md'), /\/qark-int-setup/);
assert.equal(new Set([claude.version, codex.version, anti.version]).size, 1, 'plugin manifests must share one version');

assert.equal(hooks.hooks.SessionStart[0].matcher, 'startup|clear|compact');
const hookPath = resolve(root, 'hooks/session-start.mjs');
const syntax = spawnSync(process.execPath, ['--check', hookPath], { encoding: 'utf8' });
assert.equal(syntax.status, 0, syntax.stderr);
const out = spawnSync(process.execPath, [hookPath], { encoding: 'utf8' });
assert.equal(out.status, 0, out.stderr);
const payload = JSON.parse(out.stdout);
assert.equal(payload.hookSpecificOutput.hookEventName, 'SessionStart');
const context = payload.hookSpecificOutput.additionalContext;
assert.match(context, /Impact-Driven Planning/);
assert.match(context, /even when the user does not say qark/);
assert.match(context, /systematic-debugging/);
assert.match(context, /native subagents/);
assert.doesNotMatch(context, /herdr/i);
assert.doesNotMatch(context, /install.*automatically/i);
const installer = spawnSync(process.execPath, ['--check', resolve(root, 'integrations/setup.mjs')], { encoding: 'utf8' });
assert.equal(installer.status, 0, installer.stderr);
const orch = read('agents/orchestrator.md');
assert.match(orch, /Worktree setup/);
assert.match(orch, /every planned feature/);
assert.match(orch, /Fast Path never asks/);
assert.match(read('agents/coder.md'), /git rev-parse --show-toplevel/);
assert.match(read('docs/agent-handoff-and-execution.md'), /\| Worktree \|/);
assert.match(read('agents/qa.md'), /scripts\/worktree\.mjs create/);
// Fast Path + verification: rules must agree across files
assert.match(skillMd, /never spawn subagents, unless the user explicitly asks for a Code Reviewer or QA/);
assert.match(read('docs/agent-handoff-and-execution.md'), /never spawns subagents, unless the user explicitly asks for a Code Reviewer or QA/);
assert.match(skillMd, /temporary baseline worktree/);
assert.match(orch, /temporary QA baseline worktree/);
assert.match(qa, /Smoke scope/);
assert.match(qa, /fastpath-<slug>/);
assert.match(qa, /caused by the change under test[^.]*FAIL/);
assert.match(orch, /own port, build output and cache/);
assert.match(qa, /node_modules\/\.vite/);
assert.match(reviewerMd, /no conclusions about correctness/);
// Code review and QA are on request only: rules must agree across files
assert.match(skillMd, /Review and QA on request only/);
assert.match(skillMd, /Plan approval is not such a request/);
assert.match(read('skills/qark/SKILL.md'), /only when the user explicitly asks/);
assert.match(orch, /only on explicit user request/);
assert.match(read('docs/agent-handoff-and-execution.md'), /\*\*on request only\*\*/);
assert.match(template, /run only when the user asks/);
assert.match(read('templates/global-bootstrap.md'), /only when the user explicitly asks/);
assert.match(reviewerMd, /description: Use only when the user explicitly asks/);
assert.match(qa, /description: Use only when the user explicitly asks/);
const wt = resolve(root, 'scripts/worktree.mjs');
assert.equal(spawnSync(process.execPath, ['--check', wt], { encoding: 'utf8' }).status, 0);
console.log('PASS: manifests, role specs, QA video tools, review cycle cap, worktree script, eval suite and analyzer, bootstrap JSON, setup syntax');
