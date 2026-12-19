# 13: Descrições de payments e corslab

> **Difficulty:** Light: **suggested model:** Haiku (Claude Code) / claude-4.5-haiku-thinking (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** `payments` e `corslab` ganham descrição e tecnologias nos dados do site. A página "Projetos" segue em manutenção em produção, então nada fica público ainda.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** None (can start immediately)

Status: ready-for-human

- [x] `payments` usa o texto dos dados de estudo, tem selo visível "Em andamento", deixa claro que é estudo e não cita Kubernetes
- [x] `corslab` é descrito só com o que o repositório comprova; se não der para confirmar, o texto fica pendente e isso é informado
- [x] Os textos aparecem corretamente na página em desenvolvimento
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
