# 04: Logo e ícones para o fundo escuro

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** O logo da tecla "C" aparece nítido no fundo escuro, no header, no rodapé e nas experiências, e os ícones da aba, do celular e do manifesto são refeitos a partir dele. O desenho é o mesmo; só as cores mudam.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 02 (Tema escuro "Oficina" no site todo)

Status: ready-for-human

- [x] Contorno e lateral da tecla visíveis no fundo escuro
- [x] Ícone da aba legível em 16 px, com a barra do navegador clara e escura
- [x] Ícones do celular e do manifesto atualizados em todos os tamanhos existentes
- [x] Pressionar o logo ainda afunda a tecla, toca o som e abre a escolha de switch ao segurar
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
