# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues. Use the `gh` CLI (or GitHub MCP) for all operations.

## Conventions

- Task id `YS-<N>` = GitHub issue number `#N`.
- Branch from updated `develop`: `<type>/YS-<N>-<kebab>` (`feature`, `fix`, `hotfix`, `chore`, `refactor`, `docs`, `test`, `perf`, `build`).
- Draft PR toward `develop`; title `[TYPE] YS-N - Título`; body from `.github/PULL_REQUEST_TEMPLATE.md`; `Closes #N` in plain text (never in backticks).
- Default branch is `master`: after squash-merge to `develop`, close the issue by hand if needed.
- Releases: PR `develop → master` titled `[RELEASE] vX.Y.Z`.

## Create / read / list

- **Create**: `gh issue create --title "..." --body "..."` (heredoc for multi-line bodies).
- **Read**: `gh issue view <number> --json number,title,body,labels,comments`.
- **List open**: `gh issue list --state open --json number,title,labels`.
- **Comment**: `gh issue comment <number> --body "..."`.
- Infer the repo from `git remote -v`; confirm with `gh repo view --json nameWithOwner` before the first create of a session.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## When a skill says "publish to the issue tracker"

Create a GitHub issue in this repo.

## When a skill says "fetch the relevant ticket"

Read it as in **Create / read / list** above.
