# 01: Lista única de navegação e rodapé completo

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** O visitante encontra no rodapé todas as páginas: Início, Sobre, Projetos, Certificados e Livros. Header, menu do celular e rodapé passam a ler a mesma lista de navegação, para que o destino de um item mude em um só lugar. Nesta tarefa, "Projetos" ainda aponta para a página atual.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** None (can start immediately)

Status: ready-for-human

- [x] O rodapé lista as cinco páginas e todos os links funcionam
- [x] Header, menu do celular e rodapé usam a mesma lista
- [x] Os nomes dos itens vêm das mensagens do site
- [x] O header não muda de aparência
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
