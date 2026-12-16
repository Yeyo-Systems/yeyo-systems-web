# Yeyo Systems Web adaptations for ub-mode

Use `.cursor/skills/ub-mode/SKILL.md` as written. These project rules win when they conflict:

| ub-mode | Yeyo Systems Web override |
|---|---|
| **Commit and Push** (commit often / push main line) | Strict repo gates: commit / push / PR / merge only on explicit user order (`.cursorrules` · `workflow-git-github-changelog.mdc`). Day-to-day line is `develop`; production is `master` via release PR only. |
| **TDD** | Prefer a failing high-value test first (domain branches, payload validation, non-trivial mappings). If an honest test is impractical, skip — never pad with verify-only or smoke. |
| **Test Behavior, Not Implementation** | Same as **Tests** in `workflow-git-github-changelog.mdc` / `.agents/rules/workflow-git-github.md`. |
| **Crapper / Dryer / Mutator** | Optional external tools. Not required in CI; do not block a task if they are unavailable. Stand-ins: smaller pure domain functions, extract shared policies, delete dead code when touched. |
| **Architecture / domain** | Still Clean Architecture: `src/domain/` pure (no Next/React/Firebase), presentation → hooks → use cases → repository contracts, infrastructure implements contracts. Public Firestore summaries only — never app DBs. |

## Test cull self-check (ub-mode + YS)

Delete or rewrite a test if any of these is true:

1. It would still pass if every collaborator returned `null` / empty and did nothing useful.
2. Happy-path use case that only checks a mock was called.
3. Generic “propagates error from repository” with no branch under test.
4. Paint-only render assertions with no semantic outcome.
5. Literal / enum equality with no parsing edge, legacy mapping, or policy branch.

Keep tests that prove guards, illegal-state prevention, payload validation, or user-visible outcomes.
