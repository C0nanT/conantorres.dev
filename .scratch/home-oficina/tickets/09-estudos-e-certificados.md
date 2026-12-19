# 09: Estudos e certificados

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** Logo abaixo das recomendações, uma seção única mostra à esquerda como o Conan está estudando (livro atual e `payments`) e à direita seis certificados com "Ver todos". Ela substitui a chamada de estudos atual, e o YouTube passa a ser a última seção.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 02 (Tema escuro "Oficina" no site todo)

Status: ready-for-human

- [x] Livro e `payments` vêm dos dados de estudo existentes; `payments` aparece como estudo em andamento
- [x] Há link para a seção de estudos da página "Sobre"
- [x] Os seis certificados são os da especificação, escolhidos nos dados, com no máximo um da Anthropic
- [x] "Ver todos" abre a página de certificados
- [x] A ordem é recomendações, estudos e certificados, YouTube, e o índice lateral acompanha
- [x] Sem rolagem lateral no celular
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
