# Laptop Migration Inventory: GitHub Governance Skill

Request validation explicitly on the reviewed PR head before merging. Only
pushes to `main` (including merges) run CI automatically. Verify the exact SHA
both times. See [On-demand CI before merge](SKILL.md#on-demand-ci-before-merge).


## What It Is

Reusable global AI skill that enforces Mohamed's safe GitHub workflow across Codex, OpenCode, Claude-compatible skill loaders, and future AI agents.

## Install Path

Installed and updated by the `skills` CLI, which records the source so it can
be refreshed later:

```bash
npx -y skills add MohdElBasyouni/Github-Governance-Skill -g -a '*' -y
```

Master copy:

```text
~/.agents/skills/github-governance-skill
```

Exposure symlinks are created by the CLI for every agent it knows about.
Agents that read `~/.agents/skills` directly — OpenCode among them — need none.

## Verify Command

```bash
npx -y skills list
```

## Restore Notes

1. Ensure Node is available.
2. Run the `skills add` command above; it registers the source in
   `~/.agents/.skill-lock.json`.
3. Run `npx -y skills update -g -y` to confirm it resolves against the source.
4. To remove it, run `npx -y skills remove github-governance-skill` so the lock
   entry goes with the files.

## Safety Rules Summary

- No direct push to `main` or `master`.
- Follow [merge authorization](SKILL.md#merge-authorization). Ask Mohamed for every PR until GitHub CI recovers. Only routine changes with verified green checks and reviews qualify for standing consent afterward.
- Work on compliant branches only.
- Use Conventional Commits for PR titles: `feat: ...`, `fix: ...`, `docs: ...`, `chore: ...`, `refactor: ...`, `test: ...`, or `ci: ...`.
- Run discovered checks and configured review tools before push.
- Verify PR checks and review comments before completion with `gh pr checks`, `gh pr view --comments`, and `gh run list`.
- [Address every finding](SKILL.md#review-comments), including nits, with a verified fix or an evidence-based explanation. Outstanding findings block completion and merge.
- Recommend branch protection that requires PRs, requires passing checks, blocks direct pushes to `main`, and enables automatic deletion of merged PR branches where safe and consistent with repo policy.
- After an authorized merge, delete the PR's local and remote source branches once the merge and current refs are verified. Preserve protected, shared, in-use, and changed branches. Prune and report the final state. See [merged PR branch cleanup](SKILL.md#merged-pr-branch-cleanup).
- Stop and ask before force-push, remote branch deletion outside approved PR cleanup, history rewrite, secrets, CI/CD credential changes, production deployment config changes, or destructive filesystem actions.
