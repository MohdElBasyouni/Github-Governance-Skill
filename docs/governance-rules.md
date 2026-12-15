# Governance Rules

Request validation explicitly on the reviewed PR head before merging. By default only
pushes to `main` (including merges) run CI automatically. Verify the exact SHA
both times. See [On-demand CI before merge](../SKILL.md#on-demand-ci-before-merge).


## Schedules and draft PRs

- Never create, enable or change a schedule for GitHub Actions or CI without Mohamed's explicit prior approval for that workflow and cadence. This includes `on.schedule`, cron triggers, templates and external timers that dispatch CI. Approval for a single run does not authorize recurrence.
- Never open a draft PR or convert an existing PR to draft. This ban applies without exception to the GitHub UI, CLI, API and automation. Keep unfinished work on its branch. Open PRs only when ready for review.
- [Run debate-review](../SKILL.md#opencode-debate-on-every-pr-commit) when opening a PR and for every new commit. Select two distinct OpenCode models from live availability under the free-first rule. The coding agent must babysit the PR until the exact commit’s debate finishes and findings are handled. Continue repairs and re-reviews without a fixed round limit.

## Branch Safety

- Never push directly to `main` or `master`.
- Follow [merge authorization](../SKILL.md#merge-authorization). Ask Mohamed for every PR until GitHub CI recovers. Only routine changes with verified green checks and reviews qualify for standing consent afterward.
- Always create a working branch before changes.
- Use lowercase kebab-case branch descriptions.

Allowed branch prefixes:

- `feature/`
- `fix/`
- `chore/`
- `docs/`
- `refactor/`
- `test/`
- `hotfix/`

## Pull Request Titles

PR titles must follow Conventional Commits:

- `feat: ...`
- `fix: ...`
- `docs: ...`
- `chore: ...`
- `refactor: ...`
- `test: ...`
- `ci: ...`

## Required Pre-Push Workflow

Before any push, the AI agent must:

1. Check current branch.
2. Refuse direct work on `main` or `master`.
3. Check git status.
4. Run applicable repo checks locally, including heavy validation, and record the commands and results in the PR.
5. Detect repo-specific commands from common project files.
6. Run Agency Agents Code Reviewer where available; if unavailable, report that explicitly.
7. Run CodeRabbit where available; if unavailable, report that explicitly.
8. Use Plannotator only for planning or annotation when useful.
9. Run any other configured review skill or tool from repo instructions.

## Repo Check Discovery

Look for checks in:

- `package.json`
- `pyproject.toml`
- `Makefile`
- `justfile`
- `pubspec.yaml`
- `go.mod`
- `Cargo.toml`
- repo-specific agent instructions
- CI workflow files

Prefer commands the repo already defines. Typical checks include tests, lint, analyze, typecheck, format check, and build.

Keep hosted CI to the smallest meaningful set of required gates and essential
checks that need a hosted environment. See [Minimal CI, Local Validation](../SKILL.md#minimal-ci-local-validation)
for how to handle blocked local validation and existing required checks.

## Pull Request Completion Rules

Every push invalidates earlier results. Request fresh CI on the final PR head and verify it before merge. If checks fail, read logs, fix the issue, push correction commits, and re-check. After merge, verify CI on the target branch. Report pending, failed, or unavailable checks explicitly.

Before reporting PR work done, run or check:

- `gh pr checks`
- `gh pr view --comments`
- `gh run list`

## Review Comments

[Address every finding](../SKILL.md#review-comments), including non-blocking feedback. Verify fixes or explain decisions with evidence. Unanswered or outstanding findings block completion and merge.

## Branch Protection Recommendations

Recommend GitHub repository protection rules that:

- Require a PR before merging to `main`.
- Require status checks to pass before merging.
- Block direct pushes to `main`.
- Enable automatic deletion of merged PR branches where safe and consistent with repo policy.
- Follow the [merged PR branch cleanup](../SKILL.md#merged-pr-branch-cleanup) even when GitHub's automatic branch deletion is disabled.

## Merge And Cleanup

Apply [merge authorization](../SKILL.md#merge-authorization) to the final diff. Sync the target branch, verify green checks, merge by repo convention, and pull latest target branch.

A merge under either form of authorization permits deleting the PR's local and remote source
branches. Follow the [cleanup procedure](../SKILL.md#merged-pr-branch-cleanup)
to verify the merged head, preserve branches that are protected or still in
use, guard remote deletion, prune, and report what remains.

## Stop And Ask

Stop and ask before:

- pushing to `main` or `master`
- merging without either verified standing consent or explicit per-PR approval
- force-pushing
- deleting remote branches outside the approved PR cleanup above
- deleting untracked files
- changing repo protection/settings
- rewriting git history
- adding secrets
- changing CI/CD credentials
- touching production deployment config
- making destructive filesystem changes

## ObjectNode Reminder

For ObjectNode-related repos, agents should consider TM Forum Open APIs, O-RAN, ETSI/3GPP, SMO readiness, operational readiness, and MVP practicality. Keep this quiet for non-ObjectNode repos.
