# 02: Tema escuro "Oficina" no site todo

> **Difficulty:** Heavy: **suggested model:** Opus (Claude Code) / Opus or the strongest reasoning model available (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** Todas as páginas passam a usar um único tema escuro: azul-petróleo, texto creme, dourado para ações e turquesa para detalhes e item ativo, com a paleta de partida da especificação. Cores fixas fora dos tokens são revistas, e nada some no fundo novo.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** None (can start immediately)

Status: ready-for-human

- [x] Início, Sobre, Projetos, Certificados, Livros, leitor, 404 e páginas de erro usam a nova paleta
- [x] Contraste de pelo menos 4,5:1 em texto normal e 3:1 em texto grande e contornos de foco
- [x] Nomes das empresas legíveis nas experiências, em especial Defensoria e Colégio Santa Terezinha
- [x] Logos de empresas e emissores e capas de livros visíveis, com fundo claro quando preciso
- [x] As páginas do PDF mantêm as cores originais; frase copiada e marcadores continuam visíveis sobre elas
- [x] Destaques da página "Sobre", manifesto e cor da barra do navegador seguem a paleta
- [x] A variante escura antiga, que não era ativada, foi removida
- [x] Conferido em celular, tablet e computador
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
