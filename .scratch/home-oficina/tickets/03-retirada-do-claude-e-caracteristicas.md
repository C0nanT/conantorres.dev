# 03: Retirada do "Claude" e novas características

> **Difficulty:** Light: **suggested model:** Haiku (Claude Code) / claude-4.5-haiku-thinking (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** O topo mostra quatro características, com ícones em quadradinhos: "Do problema à produção", "Decisões técnicas com porquê", "Código e pessoas, na mesma medida" e "Aprendo e passo adiante". A referência ao Claude sai do topo, da página "Sobre" e das palavras-chave.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** None (can start immediately)

Status: ready-for-human

- [x] As quatro frases aparecem nessa ordem, no celular e no computador
- [x] A animação de cursor, seu componente e o ícone que só ele usava foram removidos
- [x] Na página "Sobre", o texto começa com "Uso IA como agente e o Cursor como editor no dia a dia."; o resto do parágrafo não mudou
- [x] "claude code" saiu das palavras-chave nos dados do site e nas mensagens
- [x] Certificados, projetos do GitHub e canal do YouTube continuam citando Claude
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
