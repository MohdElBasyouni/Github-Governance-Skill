---
name: github-governance-skill
description: Enforce Mohamed's safe GitHub workflow for Codex, OpenCode, Claude-compatible skills, and other AI coding agents. Use when an agent is modifying a git repository, preparing commits, pushing branches, opening or updating pull requests, checking GitHub Actions, responding to review comments, or merging/cleaning branches.
---

# GitHub Governance Skill

## Non-Negotiable Rules

- Never create, enable or change a schedule for GitHub Actions or CI without Mohamed's explicit prior approval for that workflow and cadence. This includes `on.schedule`, cron triggers, templates and external timers that dispatch CI. Approval for a single run does not authorize recurrence.
- Never open a draft PR or convert an existing PR to draft. This ban applies without exception to the GitHub UI, CLI, API and automation. Keep unfinished work on its branch. Open PRs only when ready for review.
- Never push directly to `main` or `master`.
- Apply [merge authorization](#merge-authorization) before every merge. Require Mohamed’s explicit approval until GitHub Actions CI recovers.
- Create or switch to a working branch before code changes.
- Stop and ask before force-pushing, rewriting history, deleting remote branches outside the approved PR cleanup below, deleting untracked files, changing repo protections/settings, adding secrets, changing CI/CD credentials, touching production deployment config, or making destructive filesystem changes.
- Prefer small, reviewable pull requests.

## Branch Rules

Use lowercase kebab-case descriptions:

- `feature/<short-description>`
- `fix/<short-description>`
- `chore/<short-description>`
- `docs/<short-description>`
- `refactor/<short-description>`
- `test/<short-description>`
- `hotfix/<short-description>`

If on `main` or `master`, refuse direct work and create a compliant branch before editing.

## Pull Request Title Rules

PR titles must follow Conventional Commits:

- `feat: ...`
- `fix: ...`
- `docs: ...`
- `chore: ...`
- `refactor: ...`
- `test: ...`
- `ci: ...`

## Minimal CI, Local Validation

Apply this policy to every repository, including newly created repositories,
forks, and projects generated from templates or starter kits. Before the first
push or PR, inspect inherited `.github/workflows/` files and default triggers.
Keep full builds and test suites local by default. If the repository needs a
GitHub check, add only the smallest meaningful check for that requirement.
Apply the same defaults to templates so newly generated repositories inherit
the policy before their first push.

- Keep hosted CI to the smallest meaningful set of required merge or release
  checks and essential checks that need a hosted environment. Do not add a CI
  workflow by default. Avoid duplicate jobs, redundant triggers, and broad
  matrices when a single fast check can serve the same purpose.
- Run full native builds, broad test matrices, and repeatable integration suites
  locally by default. Limit automatic validation to pushes to `main`. Use manual
  dispatch for optional hosted builds and releases. Prefer the least expensive runner that
  can perform each check and reserve hosted macOS for work that needs it.
- When editing workflows, inventory active triggers and required check names
  before proposing changes. Eliminate overlapping triggers for the same check
  on the same revision, preserve meaningful target-branch verification, and
  cancel superseded validation runs within the same workflow. Keep release runs separate
  from PR cancellation groups.
- When usage approaches the allowance, check GitHub metered usage by repository
  and runner. With owner authorization, pause optional workflows and cancel
  their queued or running jobs. Keep any merge or release pending while its
  required CI is unavailable.
- Before pushing, run the applicable heavy work locally on the revision being
  pushed: full test suites, integration tests, build matrices, and benchmarks
  as relevant. Record the commands and outcomes in the PR. If a local check is
  blocked, report it and what is needed to run it; do not silently move it to
  hosted CI or count it as passed.
- Preserve existing required checks and branch protections. Local results do
  not satisfy required hosted checks. Reducing CI does not authorize removing
  or bypassing a required gate.

## On-demand CI before merge

- Apply this to existing workflows, forks and templates. By default allow only explicit
  `workflow_dispatch` runs and `push` restricted to `branches: [main]` for
  automatic validation, including merges. Remove PR events, other branch pushes,
  tag triggers and unapproved schedules. Preserve narrow deployment filters. Never dispatch
  a release, deployment or publishing job as a substitute for validation.
- Work locally during iteration. After review fixes, read the current PR head
  repository, branch and SHA. For each applicable validation workflow request
  a fresh run explicitly, for example `gh workflow run ci.yml --ref "$head_branch"`
  in the same repository. Use the real workflow filename. Run only reviewed,
  trusted code. For forks, missing default-branch dispatch support or ambiguous
  refs, stop and report the gap. Never substitute a run on main for a PR run.
- Match each new run by repository, workflow, `workflow_dispatch` event, branch,
  head SHA and request time. Record run links. Inspect job conclusions and the
  PR's required checks. A previous green run, an empty check list, a skipped
  validation or a successful dispatch request alone cannot establish success.
- Re-read the head immediately before merging. Any change invalidates CI and
  review. Request fresh validation after the final corrections. Block the merge
  on missing evidence, exhausted credits, unavailable CI or a budget rejection.
  Do not alter protections or weaken the trusted baseline to get a green result.
  Retain the independent Codex review gate and the [merge authorization](#merge-authorization) rule.
- After merge, verify the applicable push workflows for the exact resulting main
  commit. Investigate unexpected missing runs and fix regressions through a PR.

## Before Push

1. Check current branch with `git branch --show-current`.
2. Refuse to push from `main` or `master`.
3. Check `git status --short`.
4. Detect and run applicable repo checks locally, such as tests, lint, analyze, typecheck, format check, and build.
5. Discover commands from repo files including `package.json`, `pyproject.toml`, `Makefile`, `justfile`, `pubspec.yaml`, `go.mod`, `Cargo.toml`, and project instructions.
6. Run Agency Agents Code Reviewer when available; if unavailable, report that explicitly.
7. Run CodeRabbit when available; if unavailable, report that explicitly.
8. Use Plannotator for planning or annotation when useful, never as a replacement for code review.
9. Run any other configured review skill/tool named in repo instructions.

## OpenCode debate on every PR commit

**No fixed repair limit.** For every PR governed by this skill, this rule
overrides the two-repair and two-re-review limits in `babysit-pr`. Keep
fixing, checking and reviewing each new commit until every finding is
addressed and the current head is verified. Do not repeat a successful
review on an unchanged head. If a finding recurs, investigate the cause
before retrying. Pause only on a user stop or a genuine blocker such as
missing permission, unavailable reviewers or exhausted eligible credits.
Report the last verified SHA, remaining findings and blocker. Never bypass
the review, CI or merge authorization requirements to end the loop.
Keep this override here so upstream skills can be updated independently.

1. Start a round when opening a PR or taking over an open PR with missing evidence.
   Push one commit at a time while the PR is open. Run a round for every new
   commit, including docs, tests and repairs. Record the repository, PR and full
   head SHA. Do not push another commit until the debate finishes.
2. Run `opencode models` first. Select and announce two distinct eligible
   open-weight models using live free availability under GLOBAL-CMD-0003.
   Check actual free access, not just a name or listing. Exclude aliases of
   the same model, automatic routers and proprietary or metered fallbacks.
   GLOBAL-CMD-0003 also excludes GPT models, including open-weight GPT-OSS,
   without an explicit owner override. The adapter rejects GPT IDs by design.
   Never pin names. On a quota limit or unavailable model, report which
   occurred, refresh the list and prefer remaining eligible free options.
   If necessary check [Go limits](https://opencode.ai/console/go) and account
   coverage. Choose the largest included allowance among suitable open-weight
   models, breaking ties by request allowance then lower token cost. Never use
   paid overage. If two eligible models cannot be verified, keep the gate pending.
3. Load `debate-review` and `babysit-pr`. From the checkout, supply this round’s
   IDs from step 2 as `main_model` and `debate_model`. Set `pr_url` to the open
   PR URL, `number` to its number and `owner_repo` to its base owner/repo.
   Set `go_included_models` to an empty string for a free round. Only for
   verified Go fallback, supply the exact included `opencode-go/` IDs as a
   comma-separated list for this attempt. Never save them as defaults.
   The adapter accepts explicit OpenCode free IDs ending in `-free`, OpenRouter
   vendor/model IDs ending in `:free`, and confirmed Go selections. These
   formats do not prove eligibility. Never launch nested reviews or call live
   providers to test the adapter. Use mock executables.
   Use a fresh output directory for each attempt. The adapter checks live listing before each
   read-only dispatch. Listing alone cannot establish quota or price. The agent
   verifies eligibility before dispatch and checks for quota errors after each run. The main reviewer handles any rebuttal.

   ```bash
   : "${main_model:?select main model}" "${debate_model:?select debate model}" "${pr_url:?set PR URL}"
   skills="$HOME/.agents/skills"
   mkdir -p "$HOME/.cache" || exit 1
   round="$(mktemp -d "$HOME/.cache/debate-round.XXXXXXXX")" || exit 1
   GO_INCLUDED_MODELS="${go_included_models:-}" \
   MAIN_MODEL="$main_model" DEBATE_MODEL="$debate_model" \
     DELEGATE_SKILLS_DIR="$skills/github-governance-skill/scripts/review" \
     node "$skills/debate-review/scripts/review-pr.mjs" "$pr_url" \
       --main opencode --debate opencode --out-dir "$round"
   ```

4. The coding agent owns the wait. Stay with the process until it exits.
   On failure inspect the cause, reselect as above and retry when possible.
   Verify completed main and debate results plus any final rebuttal result.
   Reject quota errors or read-only violations. Verify model IDs, run SHA, posted review URL,
   summary and inline threads. Exit 3 requires equivalent existing evidence.
   Harvest with `bash "$skills/babysit-pr/scripts/threads.sh" "$number" "$owner_repo" --github`.
   Verify findings, address actionable issues, reply and resolve under
   `babysit-pr`. Start a fresh debate on every repair commit.
5. Recheck the live head after each round and immediately before merge. If it
   moves, retain prior evidence only for the SHA it covers and review the new
   head. Identify any skipped intermediate SHAs. Never count a cumulative diff
   as separate reviews. Report coverage gaps or failed rounds that cannot be recovered
   as pending and block completion and merge. Record each SHA, model pair,
   review link and disposition. Keep CI, Codex review and owner consent separate.
   Run locally without adding a PR workflow, schedule or background service.

## Pull Requests And Checks

When a PR exists or is created:

- Check PR status and GitHub Actions/workflow checks.
- Before reporting PR work done, run or check `gh pr checks`, `gh pr view --comments`, and `gh run list`.
- After every push, invalidate stale evidence. Explicitly request and verify final-head CI under the on-demand rule before reporting completion or merging. After merge, verify CI on the target branch and fix any regression through the normal PR workflow.
- If checks fail, read logs, fix issues, push correction commits, and re-check.
- If checks are pending, failed, or unavailable, report the exact gap and keep the merge or release pending.

## Codex GitHub Review Gate

Before every merge, verify the actual Codex GitHub review independently of CI:

1. Read the PR's current head commit SHA, Codex review summary/results, review
   submissions, conversation comments and inline review threads.
2. Wait until Codex code review explicitly reports **completed for that exact
   final head SHA**. A queued/running review, an eyes reaction, green CI, no
   inline comments yet, or a completed review of an older commit is not a pass.
3. Read every finding and thread. Fix and verify actionable issues, and resolve
   their threads only after the issue is addressed. Explain non-actionable
   findings rather than silently dismissing them. Do not merge with unresolved
   actionable findings.
4. Every new push invalidates the previous review gate. Rerun applicable local
   checks/CI and wait for Codex to complete review of the new final head; request
   a review through the repository's supported workflow if it did not trigger.
5. Immediately before merging, re-read the PR head and confirm it still matches
   the completed review's SHA, with no unresolved actionable findings. Use an
   expected-head SHA merge guard when available. Report the reviewed SHA and a
   link to the completed review evidence.

If Codex review is unavailable, skipped, errored, or cannot be confirmed for the
final head, keep the merge pending and report that specific gap. Ask how to
proceed rather than silently bypassing the review. A review exception, if the
user explicitly authorizes one, must be disclosed as an exception; never report
an unreviewed commit as reviewed. No automatic timeout authorizes a merge.

## Review Comments

**Address every finding before reporting completion or merging.** This includes
non-blocking suggestions and nits from all human and automated reviewers.
Check review summaries, PR comments and inline threads, including earlier rounds.

- Verify each finding against the code and requirements. Fix every confirmed
  issue, rerun relevant checks and cite the pushed commit and test results.
- If a change is unwarranted, explain why with evidence. If a decision or
  permission is needed, keep the finding open and report the blocker.
- Reply in the original thread or in the PR for summary findings. If posting
  is blocked, record the proposed response and reason in the handoff.
- Resolve threads only after answering and verifying the outcome. Never silently
  dismiss or defer findings. Recheck for late comments before merge.
- Summarize each outcome. Any unanswered or outstanding finding blocks
  completion and merge.

## Branch Protection Recommendations

Recommend repository protection rules that:

- Require a pull request before merging to `main`.
- Require the minimal set of meaningful hosted status checks to pass before merging.
- Block direct pushes to `main`.
- Enable automatic deletion of merged PR branches where safe and consistent with repo policy.
- Perform [merged PR branch cleanup](#merged-pr-branch-cleanup) after every authorized merge, including when GitHub's automatic branch deletion is disabled.

## Merge authorization

**Until GitHub Actions CI is back, ask Mohamed before merging each PR.**
This applies everywhere, even during a CI waiver. There is no calendar cutoff.

Use the following decision for every PR, including those managed by
`babysit-pr`. This rule overrides its blanket instruction to ask before merging.

1. **Check scope.** Inspect the entire diff and its effects, including deployment
   triggers. Always ask Mohamed for explicit approval for security, authentication,
   payments, database migrations, destructive changes, releases, production
   deployments, governance rules or repository protections. A sensitive change
   anywhere in a PR takes precedence over its title or labels. Ask if scope is
   unclear or outside the routine categories below.
2. **Verify CI recovery.** Require fresh successful `workflow_dispatch` validation
   in the target repository on the exact reviewed PR head after the outage.
   Verify all applicable workflows, jobs and required checks as described above.
   No workflow, a skipped run, a waiver, an ongoing outage or uncertain evidence
   means explicit approval is still required. Reapply this rule on any new outage.
3. **Apply standing consent.** Only after recovery, Mohamed authorizes the agent
   to merge routine documentation, tests, fixes, features, refactors and
   dependency updates without asking again, provided every gate passes.
   Stricter project rules and explicit holds always apply. Record the scope,
   CI links, final SHA and authorization basis.

Neither form of consent waives checks. Require local validation, Agency standards
and spec review, debate coverage, completed exact-head Codex review, all other
mandatory reviews and applicable CI, and no outstanding findings. Missing gates
block merging. A separately authorized exception applies only to its stated
scope and requires explicit merge approval. Preserve protections. Do not enable
GitHub auto-merge, add an approver or change repository settings.

## Merge Workflow

1. Apply [merge authorization](#merge-authorization) and record the decision.
2. Fetch remote.
3. Sync local `main` or `master` with origin.
4. Verify debate evidence for every commit pushed while the PR was open and the opening head. Verify applicable manual CI and Codex review on the exact final head. Document any explicit exception separately.
5. Recheck scope, authorization, reviews, findings, CI and the live head immediately before merging. Restart verification if anything changed. Use the repo's standard method with an expected-head guard when available.
6. Pull the latest target branch after merge and verify its CI as described above.
7. Complete the [merged PR branch cleanup](#merged-pr-branch-cleanup).
8. Check the merged repository's local `Runbook/Runbook.md` using the Local Runbook Check below.
9. Load the installed `laptop-migration-skill` and check the pinned merged PR for a concrete Laptop-Migration documentation gap. If the skill or migration checkout is unavailable, report that check as pending; do not install software or run a backup implicitly.
10. Report local and remote branch cleanup, reasons for keeping any branch, runbook status, and the migration-check result.

## Merged PR Branch Cleanup

A merge under either form of authorization also authorizes deleting that PR's source branch
locally and remotely when the following checks pass.

1. Confirm GitHub marks the PR as merged and that its recorded merge commit is
   in the updated target branch. Match the PR's head repository, branch name,
   and final head SHA to the merge you performed. For squash and rebase merges,
   this verifies the merge even when the original head is outside the target's
   commit history.
2. Preserve `main`, `master`, the source repository's default branch, the
   target branch, protected branches, and branches shared with other work or
   checked out in another worktree. Leave a branch in place if its ownership,
   protection, or use is unclear. Verify the push remote belongs to the PR's
   head repository before deleting the remote ref.
3. Check each existing ref independently against the merged PR head SHA. Leave
   a ref in place if it points to a different SHA. Move the current worktree
   to the synced target and immediately recheck the local branch SHA and
   worktrees before deleting. Use `git branch -d` when the head is in the
   target's history. For a squash or rebase whose original head is outside that
   history, use `git branch -D` after those same checks.
4. If the remote ref still exists, delete it using an explicit SHA lease
   against the PR's head remote. That guard prevents deletion if the branch
   moves between inspection and the push. The lease is authorized for this
   deletion only. Force-updating a branch or rewriting commit history still
   requires separate approval. An absent remote ref already satisfies cleanup.

   ```sh
   git push --force-with-lease="refs/heads/${branch}:${merged_head_sha}" \
     "$head_remote" ":refs/heads/${branch}"
   ```

5. Fetch with prune and verify the local branch and the actual remote ref
   again. Report which refs are absent and why any remaining branch was kept.

## Local Runbook Check

For every authorized PR merge, inspect the **local checkout of that repository**
after it is synced to the merged target revision. The root must contain a
`Runbook/` folder with `Runbook.md` inside. This is a local documentation check,
not a request to launch the app or query production services.

- Keep the runbook concise: prerequisites, dependency/setup commands, required
  configuration variable names, how to run the code, one safe verification
  command or expected result, and shutdown/cleanup only where relevant.
- Derive commands from the repository's actual manifests, scripts and maintained
  docs. For a skill/library/docs-only repository, explain how to install/use or
  validate it rather than inventing an application startup command. Link to
  detailed docs instead of duplicating them. Do not include credential values.
- Verify changed entrypoints, runtime requirements and setup instructions against
  the merged revision. Preserve valid user-authored details and unrelated work.
- When preparing a PR, include any needed runbook correction in that branch so
  the post-merge check can normally be a no-op. If missing or stale only after
  merge, make the smallest authorized correction on a new branch/worktree and
  use the normal PR/check/merge process; never edit or push the default branch.
  When permission is missing, report the exact proposed correction and ask only
  for that permission. Existing explicit approval still applies to its scope.
- A runbook-only follow-up that is now correct ends the check. Do not create
  repeated no-op PRs, commit per-merge audit logs, add CI jobs, install hooks, or
  start a watcher. Report missing local access as a blocker rather than claiming
  the folder was verified remotely.

## ObjectNode Reminder

For ObjectNode-related repositories, quietly consider TM Forum Open APIs, O-RAN, ETSI/3GPP, SMO readiness, operational readiness, and MVP practicality. Keep this reminder out of the way for non-ObjectNode repos.
