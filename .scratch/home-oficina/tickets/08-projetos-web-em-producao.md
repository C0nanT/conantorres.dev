# 08: Projetos web em produção

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** A página inicial ganha a seção "Projetos web em produção", antes das recomendações, com PROEX em card grande, DOE, Decision Suite e Gestão SistemaPET. O conteúdo vem dos dados do site, com os textos da especificação. O número do topo e o item "Projetos" levam à seção.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 01 (Lista única de navegação e rodapé completo), 02 (Tema escuro "Oficina" no site todo), 03 (Retirada do "Claude" e novas características)

Status: ready-for-human

- [x] Os quatro cards usam os textos da especificação, sem cargo, e o PROEX é o maior
- [x] Sem imagem, só a área da imagem mostra a faixa "Imagem em breve"; título e texto ficam legíveis
- [x] Tecnologias e endereço ausentes não aparecem; com imagem e endereço preenchidos nos dados, o card os mostra
- [x] "Projetos em produção" substitui "Projetos Freelance" no topo, com total calculado dos dados e link para a seção
- [x] "Projetos" no header, menu e rodapé leva à seção a partir de qualquer página e não fica marcado como página ativa
- [x] A seção está no índice lateral e não tem botão "Ver todos"
- [x] O `TODO.md` recebeu as pendências por card, sem perder o que já tinha
- [x] O tipo dos dados e o `AGENTS.md` foram atualizados
- [x] Sem rolagem lateral no celular
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
