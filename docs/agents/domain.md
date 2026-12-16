# Domain Docs

How engineering skills should consume this repo's domain documentation.

## Before exploring, read these

- **`GLOSSARY.md`** at the repo root (create lazily via `/domain-modeling` when terms are resolved).
- **`docs/adr/`** when ADRs exist for the area you are about to change.
- Layer rules: `.agents/rules/clean-architecture.md` and security isolation for Firestore / app DBs.

If glossary or ADRs do not exist yet, **proceed silently**. Do not block work on creating them upfront.

## File structure

Single-context repo:

```
/
├── GLOSSARY.md          ← optional until domain-modeling needs it
├── docs/adr/            ← optional ADRs
├── docs/agents/         ← agent config (this file, issue-tracker)
└── src/
    ├── domain/          ← pure TypeScript; no Next/React/Firebase
    ├── infrastructure/
    ├── presentation/
    └── app/
```

## Vocabulary

When output names a domain concept (issue title, refactor proposal, test name), use the term as defined in `GLOSSARY.md` when that file exists. Prefer existing entity names (`App`, repository contracts, use cases) over invented synonyms.

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently overriding.
