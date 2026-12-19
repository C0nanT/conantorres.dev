# 05: Header em cápsula

> **Difficulty:** Standard: **suggested model:** Sonnet (Claude Code) / Sonnet (Cursor). Suggestion only, use whatever model you have to hand.

**Spec:** `../SPEC.md`

**What to build:** O header vira uma cápsula flutuante, centralizada, com fundo translúcido, logo e ícones das páginas. O item ativo se expande com o nome. No celular, a cápsula tem logo e botão de menu. Não há relógio nem botão "Contato". O espaço da lupa fica para a tarefa da busca, sem botão inativo.

**Seams:** None (sem testes automatizados, conforme a especificação)

**Blocked by:** 01 (Lista única de navegação e rodapé completo), 02 (Tema escuro "Oficina" no site todo)

Status: ready-for-human

- [x] A cápsula acompanha a rolagem sem esconder o conteúdo no topo das páginas
- [x] Item ativo expandido; os outros mostram o nome no mouse e no foco por teclado
- [x] O menu do celular abre abaixo da cápsula, fecha com Esc e ao tocar fora
- [x] Áreas de toque de pelo menos 44 px e nenhuma rolagem lateral em 320 px
- [x] Ir a uma seção e o índice lateral consideram a altura da cápsula
- [x] Som de tecla, anel ao segurar e escolha de switch funcionam
- [x] Transições param com menos movimento ativado
- [x] `pnpm check`, `pnpm typecheck`, `pnpm test` e `pnpm build` passam
