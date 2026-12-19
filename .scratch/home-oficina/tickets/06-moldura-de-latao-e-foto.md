# 06: Moldura de latão e foto recortada

> **Difficulty:** Heavy: **suggested model:** Opus (Claude Code) / Opus or the strongest reasoning model available (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** A foto do blazer, com o fundo recortado, aparece numa moldura própria em vetor: latão, cantos cortados, filete turquesa, teclas no lugar das pedras e engrenagens discretas ao fundo. O selo de disponibilidade vira a plaquinha da base. No celular, a moldura é simplificada.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 02 (Tema escuro "Oficina" no site todo), 03 (Retirada do "Claude" e novas características)

Status: ready-for-human

- [x] O desenho é próprio, inspirado na Oficina do portfólio de referência, sem copiar o arquivo
- [x] Rosto, corpo e roupa não foram alterados; só o fundo foi removido
- [x] Sem halo claro no recorte; se o cabelo ficar ruim, usa a foto de camiseta já recortada e isso é informado
- [x] A plaquinha mantém o link e a animação do selo
- [x] A foto tem texto alternativo e a moldura é ignorada por leitores de tela
- [x] A foto do topo carrega com prioridade e em tamanho adequado
- [x] Conferido em celular, tablet e computador
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
