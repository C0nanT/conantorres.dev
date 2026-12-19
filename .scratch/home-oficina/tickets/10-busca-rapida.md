# 10: Busca rápida Ctrl+K

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** Com Ctrl+K, ⌘K ou a lupa da cápsula, o visitante abre uma janela para ir a páginas e seções da página inicial, copiar o e-mail ou abrir WhatsApp, LinkedIn e GitHub. Funciona em todas as páginas do site, menos no leitor.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 05 (Header em cápsula), 08 (Projetos web em produção), 09 (Estudos e certificados)

Status: ready-for-human

- [x] O atalho abre e fecha; a lupa aparece também no celular
- [x] Páginas usam a lista única de navegação, e "Projetos" segue o mesmo destino do menu
- [x] Ir a uma seção funciona também a partir de outra página
- [x] A busca ignora acentos e maiúsculas, aceita várias palavras e avisa quando não acha nada
- [x] Setas, Enter e Esc funcionam; o foco fica na janela e volta para onde estava
- [x] Leitores de tela anunciam a janela, o campo e a opção ativa
- [x] Copiar e-mail mostra confirmação
- [x] Nenhuma biblioteca nova foi instalada
- [x] O `AGENTS.md` descreve a busca
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
