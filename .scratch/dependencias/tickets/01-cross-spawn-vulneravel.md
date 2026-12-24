# 01: Corrigir as vulnerabilidades do cross-spawn

**What to build:** Adicionar `"cross-spawn@>=7 <7.1.1": "^7.1.1"` em `pnpm.overrides` no `package.json` e atualizar o `pnpm-lock.yaml`.

**Contexto:** 3 alertas do Dependabot (CVE-2026-137199 crítica, CVE-2026-137197 e CVE-2026-137198 altas). Só afetam Windows. O pacote vem de `lint-staged` 15.5.2 > `execa` 8.0.1 > `cross-spawn` 7.0.6, dependência de desenvolvimento, fora do site em produção. Sem urgência.

**Seams:** None (sem testes automatizados novos)

**Blocked by:** None

Status: ready-for-human

- [x] `pnpm audit` sem alertas do `cross-spawn`
- [x] Hook de pre-commit continua funcionando
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
- [x] Alertas fechados no GitHub depois do push

## Comments

Incluído no mesmo commit: override do `postcss-selector-parser` subiu para 6.1.6 (alerta moderado). `pnpm audit` sem nenhum alerta.
