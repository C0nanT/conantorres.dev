# 07: Frase de destaque e diagramas de arquitetura

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** Depois das experiências, o visitante lê em destaque: "O problema define a arquitetura, a arquitetura orienta a tecnologia." Atrás da frase e da moldura, linhas turquesa em estilo de planta técnica mostram cliente → API → fila → serviços → banco, com um pulso leve.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 06 (Moldura de latão e foto recortada)

Status: ready-for-human

- [x] A frase aparece exatamente como escrita, logo após as experiências, e fora do índice lateral
- [x] O mesmo diagrama serve à frase e à moldura, sem código duplicado
- [x] O pulso anima só transform ou opacidade e para com menos movimento ativado
- [x] O diagrama é ignorado por leitores de tela e não prejudica a leitura
- [x] Sem rolagem lateral no celular
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
