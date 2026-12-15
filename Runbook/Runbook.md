# Runbook

This repository contains an agent workflow skill, not an executable application.

## Install or refresh

With Node/npm and access to the GitHub source repositories:

```sh
npx -y skills add MohdElBasyouni/Github-Governance-Skill -g -a '*' -y
npx -y skills add MohdElBasyouni/Laptop-Migration-Skill -g -a '*' -y
npx -y skills list -g
```

The canonical skills live under `~/.agents/skills/`. Start a new agent session
if its skill list is cached. Use `$github-governance-skill` when working on a
repository, preparing a PR or performing an authorized merge.

## Verify the workflow

Check [merge authorization](../SKILL.md#merge-authorization). During a CI
outage, even a documentation PR requires explicit approval. After recovery,
a routine docs PR with every gate passed qualifies for standing consent.
A governance change, including an edit to this rule, always requires approval.

Read the applicable repository instructions and `SKILL.md`. Run applicable
heavy checks locally before pushing and record the results in the PR. A merge
must report PR/check status, completed Codex GitHub review evidence for the
exact final head SHA, branch cleanup, the local `Runbook/Runbook.md` check and
the migration-check result. The migration check may correctly report no change.

No background process, Git hook or CI job is installed by these skills. There
is no server to start or stop. Edit the source repository on a branch, review
and merge it, then refresh the source-aware installation rather than editing
only the installed copy.

## Verify per-commit debate support

Use Node.js 18+, Git, authenticated GitHub CLI, Bash, jq and OpenCode.
Confirm that the global skills directory includes the review runner,
thread harvester and OpenCode delegate before taking over a PR.

```bash
skills="$HOME/.agents/skills"
node "$skills/debate-review/scripts/review-pr.mjs" --help
bash -n "$skills/babysit-pr/scripts/threads.sh"
node "$skills/opencode-delegate/scripts/relay.mjs" --help
node "$skills/github-governance-skill/scripts/review/opencode-delegate/scripts/relay.mjs" --help
opencode models
```

Follow [the per-commit procedure](../SKILL.md#opencode-debate-on-every-pr-commit)
for live selection and review. These checks do not post a review.
