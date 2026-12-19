# 11: Imagem de compartilhamento

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** Quem recebe o link do site vê uma prévia com a identidade nova: foto na moldura, logo, nome, cargo e Defensoria.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 04 (Logo e ícones para o fundo escuro), 06 (Moldura de latão e foto recortada)

Status: ready-for-human

- [x] Imagem em 1200 × 630, legível em tamanho pequeno
- [x] Usa a mesma foto, moldura e paleta do site
- [x] Todas as páginas que usavam a imagem antiga mostram a nova
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
