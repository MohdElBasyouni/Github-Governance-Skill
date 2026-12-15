# GitHub Governance Skill

Request validation explicitly on the reviewed PR head before merging. By default only
pushes to `main` (including merges) run CI automatically. Verify the exact SHA
both times. See [On-demand CI before merge](SKILL.md#on-demand-ci-before-merge).


`github-governance-skill` is a reusable global AI skill for enforcing Mohamed's safe GitHub workflow across Codex, OpenCode, Claude-compatible skill loaders, and future AI coding agents.

It is intentionally strict about branches, PR checks, review comments, and merge consent. The skill helps agents do useful work without accidentally pushing to protected branches, skipping checks, ignoring review feedback, or merging without authorization.

## What It Enforces

- Never create, enable or change a schedule for GitHub Actions or CI without Mohamed's explicit prior approval for that workflow and cadence. This includes `on.schedule`, cron triggers, templates and external timers that dispatch CI. Approval for a single run does not authorize recurrence.
- Never open a draft PR or convert an existing PR to draft. This ban applies without exception to the GitHub UI, CLI, API and automation. Keep unfinished work on its branch. Open PRs only when ready for review.
- [Run debate-review](SKILL.md#opencode-debate-on-every-pr-commit) when opening a PR and for every new commit. Select two distinct OpenCode models from live availability under the free-first rule. The coding agent must babysit the PR until the exact commit’s debate finishes and findings are handled. Continue repairs and re-reviews without a fixed round limit.
- No direct pushes to `main` or `master`.
- Follow [merge authorization](SKILL.md#merge-authorization). Ask Mohamed for every PR until GitHub CI recovers. Only routine changes with verified green checks and reviews qualify for standing consent afterward.
- Work starts on a compliant branch such as `feature/<short-description>` or `fix/<short-description>`.
- PR titles follow Conventional Commits, such as `feat: ...`, `fix: ...`, `docs: ...`, `chore: ...`, `refactor: ...`, `test: ...`, and `ci: ...`.
- Hosted CI stays minimal. Run heavy validation locally before pushing and record the commands and results in the PR. Existing required checks still have to pass on the final PR head.
- Agency Agents Code Reviewer, CodeRabbit, Plannotator, and other configured review tools are routed according to their proper roles.
- PR checks and GitHub Actions must be checked with `gh pr checks`, `gh pr view --comments`, and `gh run list` before completion is reported.
- Codex GitHub review must finish on the exact final PR commit before merge; read its findings and inline threads, address actionable issues, and repeat the gate after every push. Missing or failed review keeps the merge pending.
- [Address every finding](SKILL.md#review-comments), including non-blocking feedback. Verify fixes or explain decisions with evidence. Unanswered or outstanding findings block completion and merge.
- Destructive or sensitive actions trigger stop-and-ask behavior.

## Branch Protection Recommendations

Recommended GitHub repository settings:

- Require a PR before merging to `main`.
- Require status checks to pass before merging.
- Block direct pushes to `main`.
- Enable automatic deletion of merged PR branches where safe and consistent with repo policy.
- Follow the [merged PR branch cleanup](SKILL.md#merged-pr-branch-cleanup) even when GitHub's automatic branch deletion is disabled.

## Post-Merge Cleanup

A merge under either form of authorization permits deleting that PR's local and remote source
branches after verifying the merge and the current refs. Agents preserve
default, target, protected, shared, and changed branches, then prune and
report the final branch state. All other remote branch deletions require
Mohamed's approval.

## Local runbook and migration checks

Every merge checks the local repository root for `Runbook/Runbook.md` with
concise, source-backed setup and run instructions. Preparing the runbook in the
original PR avoids a follow-up. Missing/stale instructions are corrected only
through the normal authorized branch/PR process, never directly on `main`.

Afterward, the installed `laptop-migration-skill` checks whether that merged
change needs a small update to the separate Laptop-Migration documentation.
It does not back up project code/data or start migration commands. Install its
source from the private `MohdElBasyouni/Laptop-Migration-Skill` repository with
the source-aware skills CLI. Both checks run within the agent workflow; no
Git hook, scheduler, extra CI workflow, or background execution is installed.

## Install

This is a repository-root skill, so it installs with the
[`skills`](https://github.com/vercel-labs/skills) CLI — the same source-aware
installer used for every other skill on the machine. It records the source in
`~/.agents/.skill-lock.json`, which is what lets `skills update` refresh it
later.

```bash
npx -y skills add MohdElBasyouni/Github-Governance-Skill -g -a '*' -y
```

The skill is installed once, at:

```text
~/.agents/skills/github-governance-skill
```

and symlinked into every agent directory the CLI knows about. Agents that read
`~/.agents/skills` directly — OpenCode among them — need no symlink at all.

To see what the repository offers before changing anything:

```bash
npx -y skills add MohdElBasyouni/Github-Governance-Skill -l
```

### No Node?

The CLI needs Node. On a machine without it, install by hand:

```bash
git clone https://github.com/MohdElBasyouni/Github-Governance-Skill.git
cp -R Github-Governance-Skill ~/.agents/skills/github-governance-skill
```

A hand-placed copy has no recorded source, so `skills update` will not see it
and it will silently go stale. Re-run the command above once Node is available.

## Update

```bash
npx -y skills update -g -y
```

## Verify

There is no separate verification script: the installer compares the installed
copy against the source itself, so `skills add` and `skills update` are the
check. To see what is registered:

```bash
npx -y skills list
```

## Uninstall

```bash
npx -y skills remove github-governance-skill
```

This removes the installed copy, the symlinks, **and** the lock entry. Removing
the files by hand instead leaves the lock entry behind, and the next
`skills update` quietly reinstalls the skill.

## Remote-Ready Setup

This project is safe to turn into a GitHub repository later. Do not create or connect a remote until Mohamed provides the remote URL.

When ready:

```bash
cd /Users/Patchivic/Library/CloudStorage/OneDrive-Personal/Coding/AI_Skills/github-governance-skill
git remote add origin <REMOTE_URL_FROM_MOHAMED>
git branch -M main
git push -u origin main
```

Do not push without Mohamed's explicit consent.
