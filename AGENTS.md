# AGENTS.md — Yeyo Systems Web Platform

Instrucciones para agentes de IA (Google Antigravity, Cursor, Gemini CLI). Resumen completo en `.antigravityrules` (idéntico a `.cursorrules`); detalle canónico en `.agents/rules/`.

## Reglas

| Regla | Archivo | Cursor |
|---|---|---|
| Clean Architecture | `.agents/rules/clean-architecture.md` | `.cursor/rules/clean-architecture-and-layers.mdc` |
| Security Isolation | `.agents/rules/security-isolation.md` | `.cursor/rules/security-isolation.mdc` |
| Styling & Theme | `.agents/rules/styling-theme.md` | `.cursor/rules/styling-and-ui.mdc` |
| Manejo de errores | `.agents/rules/error-handling.md` | `.cursor/rules/error-handling-try-catch.mdc` |
| Flujo Git/GitHub y CHANGELOG | `.agents/rules/workflow-git-github.md` | `.cursor/rules/workflow-git-github-changelog.mdc` |
| Verificación manual | `.agents/rules/manual-verification.md` | `.cursor/rules/manual-verification.mdc` |

## Agent skills

### Issue tracker

GitHub Issues (`YS-<N>` = `#N`). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context. See `docs/agents/domain.md`.

| Skill | Path | When |
|---|---|---|
| **ub-mode** | `.cursor/skills/ub-mode/SKILL.md` (+ `YS.md` overrides) | `/ub-mode` or reduced principles; test behavior over implementation |
| **yeyo-agent-toolkit** | user store / `~/.agents/skills/yeyo-agent-toolkit` | Onboard MCP/skills stack for any Yeyo app |
| **improve-codebase-architecture** | `.agents/skills/` (local, gitignored) or `~/.agents/skills/` | Periodic deepening scan → HTML report (not every PR) |
| **codebase-design** / **domain-modeling** / **grilling** | same | Design a module; architecture loop |
| **diagnosing-bugs** / **wayfinder** | same | Bugs vs seams; multi-session efforts |
| **frontend-design** / **diagram-design** | `~/.agents/skills/` | UI craft / architecture diagrams |

## Restricciones críticas

1. Sin orden explícita: no commit, push, PR, merge, despliegue ni cambios en Firebase, secretos, DNS o `master`.
2. No importar Next.js, React, Firebase ni Supabase en `src/domain/`.
3. No hardcodear credenciales; nunca secretos con `NEXT_PUBLIC_`.
4. Componentes solo llaman hooks; hooks llaman use cases.
5. Este sitio solo consume resúmenes públicos en Firestore; nunca lee las bases de datos de las apps.

## Stack

- Next.js 16 App Router con export estático, React 19, TypeScript strict.
- Tailwind CSS v4 con tokens semánticos, next-themes.
- Firebase 12 (Firestore `onSnapshot`, solo lectura pública).
- Estado: React state + custom hooks.

## Comandos

```bash
npm ci
npm run lint
npm run typecheck
npm run build      # genera out/
python3 -m http.server 4173 --directory out   # revisar el export estático
```

## Entornos

| Rama | Proyecto Firebase | URL |
|---|---|---|
| `develop` | `yeyo-systems-web` | https://yeyo-systems-web.web.app |
| `master` | `yeyo-systems` | https://yeyosystems.com |

Detalle, variables y rollback: `docs/development-environment.md`.

## Flujo de capas

```
Presentation (src/presentation + src/app)
 ↓ usa
Use Cases (src/domain/use-cases)
 ↓ depende de contratos
Repositories (src/domain/repositories) ← interfaces
 ↑ implementado por
Infrastructure (src/infrastructure)
```

## Aplicaciones del ecosistema

| App | Estado | Descripción |
|-----|--------|-------------|
| Kubiix | Producción | Ventas e inventario (telas, peso, unidades) — Supabase (AISLADO); https://kubiix.com |
| Cortex | Beta | Gestión educativa, Ley 070 — no es una app de IA (AISLADO) |
| Saberio | Alpha | Venta de cursos y contenido educativo (AISLADO) |
| Praxio | En diseño | Agenda y cobro para profesionales de servicios |
| Fluxio | En diseño | Pasarela de pagos propia del ecosistema |
| Librix | Planificada | Contabilidad para contadores y apps enlazadas |
| Comunix | En diseño | Gestión de OTB y juntas vecinales (Bolivia) |
| Penitentiary | En desarrollo | Gestión de información penitenciaria (web) |
| Amateur Things | Alpha | Contenido para adultos — no listado en el sitio |
