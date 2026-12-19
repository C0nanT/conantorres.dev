# 15: Liberar a página "Projetos"

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** A página "Projetos" abre em produção, com os projetos web em produção primeiro e os do GitHub depois. Menu, busca e rodapé voltam a apontar para ela, e a seção da página inicial ganha "Ver todos".

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 12 (Revisar e publicar a entrega 1), 14 (Aprovar textos e confirmar sistemas no ar)

Status: ready-for-agent

- [ ] Com o ambiente configurado como produção, a página abre sem bloqueio
- [ ] Os sistemas confirmados na tarefa 14 aparecem só na página, e os quatro principais também na inicial
- [ ] O número do topo continua contando os cards da seção da página inicial
- [ ] Menu, busca e rodapé levam à página, e o item fica ativo nela
- [ ] "Ver todos" leva da seção à página
- [ ] Componente de manutenção e variável de ambiente removidos só se nada mais os usar
- [ ] O `AGENTS.md` foi atualizado
- [ ] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
