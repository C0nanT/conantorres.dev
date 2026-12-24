# Página inicial nova e identidade "Oficina"

Status: ready-for-agent

## Problem Statement

O site do Conan é visitado por recrutadores e líderes técnicos, que decidem em segundos se vale conversar. Hoje a página inicial não ajuda o bastante nessa decisão:

- As cores (fundo claro, terracota) lembram a identidade do Claude, não a do Conan.
- A primeira tela mostra uma faixa "Em manutenção" sobre um dos números.
- Não há nenhum projeto profissional à mostra. O menu leva à página "Projetos", que está em manutenção em produção.
- Estudos e certificados aparecem pouco, depois do YouTube.
- O header ocupa a largura toda e é comum; o rodapé não lista todas as páginas.

A referência é o portfólio de um amigo, derivado deste, em que o header, a moldura da foto, as características, os cards de projetos e a seção de estudos e certificados ficaram melhores.

## Solution

Uma página inicial reorganizada, com identidade própria no estilo "Oficina": tema só escuro, azul-petróleo com dourado e turquesa, foto numa moldura de latão com teclas e diagramas de arquitetura ao fundo. O header vira uma cápsula flutuante com busca rápida. Entram a seção "Projetos web em produção", uma frase de destaque e uma seção que junta estudos e certificados.

São duas entregas:

1. **Entrega 1:** identidade, header, página inicial, rodapé e ajustes de texto. O item "Projetos" do menu leva à seção da página inicial.
2. **Entrega 2, só depois de a primeira estar publicada:** a página "Projetos" é liberada.

## User Stories

### Identidade

1. Como recrutador, quero que o site tenha uma identidade marcante, para lembrar do Conan entre outros candidatos.
2. Como Conan, quero que as cores não lembrem o Claude, para o site parecer meu.
3. Como visitante, quero contraste suficiente em todo texto, para ler sem esforço no fundo escuro.
4. Como visitante, quero que logos de empresas, emissores e capas de livros continuem visíveis no tema escuro.
5. Como visitante, quero que todas as páginas usem a mesma identidade, para não sentir que mudei de site.
6. Como leitor do livro, quero que a interface do leitor use a nova paleta e que as páginas do PDF continuem com as cores originais.
7. Como pessoa que recebe o link no WhatsApp ou no LinkedIn, quero ver uma prévia com a identidade nova, para reconhecer o site.
8. Como visitante, quero ver o logo da tecla "C" com nitidez no fundo escuro e na aba do navegador.

### Header e busca

9. Como visitante, quero um header flutuante e compacto, para navegar sem perder espaço de leitura.
10. Como visitante, quero ver qual página está ativa, com o nome dela aberto ao lado do ícone.
11. Como visitante, quero saber o nome de cada ícone ao passar o mouse ou focar nele.
12. Como Conan, quero que o logo mantenha o som de tecla e a escolha de switch ao segurar.
13. Como visitante, quero abrir a busca com Ctrl+K ou ⌘K, para chegar rápido aonde quero.
14. Como visitante no celular, quero abrir a busca por uma lupa, porque não tenho atalho de teclado.
15. Como visitante, quero ir para qualquer página ou seção da página inicial pela busca, mesmo estando em outra página.
16. Como recrutador, quero copiar o e-mail ou abrir WhatsApp, LinkedIn e GitHub pela busca, para falar com o Conan.
17. Como visitante, quero que a busca ignore acentos e maiúsculas, para achar "recomendações" digitando "recomendacoes".
18. Como visitante que usa teclado, quero navegar com setas, executar com Enter e fechar com Esc, com o foco voltando para onde estava.
19. Como visitante com leitor de tela, quero que a janela, o campo e a opção ativa sejam anunciados.
20. Como visitante, quero uma mensagem clara quando a busca não encontra nada.
21. Como visitante no celular, quero continuar tendo o menu com todas as páginas e contatos.

### Topo

22. Como recrutador, quero ver nome, cargo, cidade e foto sem rolar a página.
23. Como recrutador, quero ver em quatro frases curtas como o Conan trabalha.
24. Como visitante, quero ver a foto real do Conan numa moldura caprichada, para associar um rosto ao nome.
25. Como visitante no celular, quero uma moldura simplificada, que caiba na tela estreita.
26. Como recrutador, quero ver quantos projetos em produção ele tem e clicar no número para chegar a eles.
27. Como recrutador, não quero ver avisos de manutenção na primeira tela.

### Conteúdo da página inicial

28. Como líder técnico, quero ler a frase que resume a forma de pensar do Conan logo antes dos projetos.
29. Como recrutador, quero ver projetos web em produção com o que ele fez e o resultado.
30. Como recrutador, quero identificar o projeto principal pelo tamanho do card.
31. Como Conan, quero que a imagem que falta apareça com a faixa "Imagem em breve", sem esconder título e texto.
32. Como Conan, quero uma lista no `TODO.md` com o que falta em cada card, para preencher depois.
33. Como Conan, quero completar um card editando só os dados do site.
34. Como Conan, quero que nenhuma tela interna ou dado real apareça sem autorização.
35. Como recrutador, quero ver o que ele estuda agora e os principais certificados juntos, logo depois das recomendações.
36. Como recrutador, quero abrir a lista completa de certificados a partir dessa seção.
37. Como visitante, quero que o índice lateral acompanhe a nova ordem das seções.
38. Como visitante que prefere menos movimento, quero que pulsos e transições parem.
39. Como visitante, quero chegar a Projetos, Certificados e Livros pelo rodapé.

### Entrega 2

40. Como recrutador, quero abrir a página "Projetos" e ver primeiro os projetos web em produção e depois os do GitHub.
41. Como recrutador, quero que todo projeto do GitHub listado tenha descrição.
42. Como recrutador, quero ir da seção da página inicial para a página completa.

## Implementation Decisions

### Identidade

- O site passa a ter **um único tema, escuro**. Os tokens de cor do tema principal recebem a nova paleta; a variante escura que existe hoje e não é ativada sai junto com os usos dela que o trabalho tocar.
- Ponto de partida da paleta, ajustável para cumprir o contraste: fundo `#10202a`, texto creme `#efe3cf`, dourado `#d4a24c`, turquesa `#45d3cb`. Superfícies e bordas são variações do azul-petróleo.
- Papéis: **dourado** para botões, links e ações; **turquesa** para detalhes, item ativo e diagramas. Texto sobre dourado é escuro.
- Contraste mínimo: 4,5:1 para texto normal e 3:1 para texto grande e contornos de foco.
- Cores fixas fora dos tokens precisam ser revistas: cor do nome das empresas nas experiências (Defensoria e Colégio Santa Terezinha usam tons escuros que somem no fundo novo), destaques da página "Sobre", página de erro global, manifesto e cor da barra do navegador.
- Logos e capas que sumirem no escuro ganham um fundo claro.
- As páginas do PDF no leitor não mudam de cor. A frase copiada e os marcadores devem continuar visíveis sobre elas.
- O logo da tecla "C" mantém o desenho, com cores ajustadas. Ícones da aba, do celular e do manifesto são refeitos a partir dele.
- A imagem de compartilhamento é refeita com a moldura, a paleta, o nome, o cargo e a Defensoria.

### Retirada do "Claude"

- Sai: o item "Claude no dia a dia", o componente da animação de cursor, o ícone que só ele usa, e o termo "claude code" das palavras-chave, tanto nos dados do site quanto nas mensagens.
- Muda: na página "Sobre", o texto passa a "Uso IA como agente e o Cursor como editor no dia a dia."; o resto do parágrafo fica igual.
- Fica, por ser fato: certificados, descrições dos projetos do GitHub e do canal do YouTube.

### Header

- Cápsula centralizada, flutuante e fixa no topo, com fundo translúcido, borda e cantos arredondados. Contém logo, ícones das páginas, divisor e botão de busca. **Sem relógio e sem botão "Contato".**
- O item ativo se expande com o nome, como já acontece hoje. Os demais mostram o nome em dica, também no foco por teclado.
- No celular: logo, lupa e botão do menu atual. O menu abre abaixo da cápsula, e sua posição deixa de depender da altura da barra antiga.
- Áreas de toque de pelo menos 44 px. A rolagem até seções e o índice lateral consideram a altura da cápsula.
- O som de tecla, o anel ao segurar e a escolha de switch continuam funcionando.
- Na entrega 1, "Projetos" aponta para a seção de projetos da página inicial, a partir de qualquer página. O item não fica marcado como página ativa.

### Busca rápida

- Janela modal aberta por Ctrl+K, ⌘K ou pela lupa. O mesmo atalho fecha. Vale nas páginas do site, não no leitor.
- Grupos: **Páginas** (Início, Sobre, Projetos, Certificados, Livros), **Seções** da página inicial e **Ações** (copiar e-mail, abrir WhatsApp, LinkedIn e GitHub).
- "Projetos" segue o mesmo destino do menu em cada entrega, vindo de uma única lista de navegação usada por header, menu, busca e rodapé.
- Filtra por todas as palavras digitadas, sem acento e sem diferenciar maiúsculas. Não busca dentro de livros, certificados ou projetos.
- Foco preso na janela e devolvido ao fechar; setas, Enter e Esc funcionam; a opção ativa fica sempre visível. Copiar e-mail confirma com o aviso já usado no site.
- Preferir o que o navegador e as dependências atuais oferecem, sem biblioteca nova.

### Ordem da página inicial

1. Topo
2. Experiências
3. Frase de destaque
4. Projetos web em produção
5. Recomendações
6. Estudos e certificados
7. YouTube

As seções com identificador entram no índice lateral; a frase não entra.

### Topo

- Quatro características, com ícones em quadradinhos, nesta ordem:
  1. Do problema à produção
  2. Decisões técnicas com porquê
  3. Código e pessoas, na mesma medida
  4. Aprendo e passo adiante
- O botão principal continua "Ver Recomendações".
- O número "Projetos Freelance" e sua faixa saem. Os números de projetos favoritos, certificações e anos continuam.
- Entra **"Projetos em produção"**, com o total de cards da seção, calculado dos dados, e link para ela.

### Moldura e foto

- Desenho próprio em vetor, inspirado na Oficina do amigo, sem copiar o arquivo dele: latão, cantos cortados, filete turquesa, **teclas no lugar das pedras** e engrenagens discretas ao fundo.
- Foto: a do blazer, com o fundo recortado. **Nada no rosto, corpo ou roupa é alterado.** Se o recorte do cabelo ficar ruim, usar a foto de camiseta preta já recortada.
- O selo de disponibilidade vira a plaquinha na base da moldura, com o mesmo link e animação.
- No celular, a mesma foto com uma versão simplificada da moldura.

### Diagramas de arquitetura

- Linhas finas turquesa, como planta técnica, atrás da moldura e atrás da frase de destaque.
- Mostram: cliente → API → serviço → fila → serviço → banco.
- Um pulso leve percorre as linhas, animando só transform ou opacidade, e fica parado com `prefers-reduced-motion`.
- São decorativos: escondidos de leitores de tela e sem atrapalhar a leitura.

### Frase de destaque

> O problema define a arquitetura, a arquitetura orienta a tecnologia.

Texto grande, em faixa própria entre as experiências e os projetos.

### Projetos web em produção

- Título da seção: **Projetos web em produção**.
- Os projetos ficam nos dados do site, separados da lista de repositórios do GitHub, com: identificador, nome, contexto, texto, tecnologias, imagem opcional, endereço público opcional e indicação de destaque. O tipo dos dados é atualizado junto.
- Os cards dizem o que o Conan fez, sem citar cargo.
- Conteúdo inicial, só com fatos já publicados pelo Conan:

| Projeto | Contexto | Texto | Tecnologias |
|---|---|---|---|
| **PROEX** (card grande) | Defensoria Pública de SC | Liderei o desenvolvimento do sistema, construído do zero e usado por mais de 150 defensores públicos em todo o estado de Santa Catarina. | pendente |
| **Diário Oficial Eletrônico** | Defensoria Pública de SC | Conduzi a modernização da plataforma que publica os atos oficiais da instituição, com mais segurança, observabilidade e deploy automatizado. | TypeScript, PostgreSQL |
| **Decision Suite** | FiveLabs | Construí serviços, regras de negócio e integrações de uma plataforma que usa agentes de IA para apoiar decisões executivas. | Laravel, React, PostgreSQL |
| **Gestão SistemaPET** | SistemaPET | Mantive e evoluí o ERP de gestão para o mercado pet, com mais de 750 clientes. | pendente |

- **Imagem ausente:** a área da imagem mostra a faixa já existente, com o texto "Imagem em breve". Título, texto e tecnologias ficam legíveis, sem desfoque.
- **Outros campos ausentes** (tecnologias, endereço): simplesmente não aparecem.
- Imagens só entram quando o Conan fornecer uma tela pública ou autorizada, sem dados reais. O link só aparece se houver endereço público.
- No computador, card grande ao lado ou acima dos menores; no celular, uma coluna ou carrossel, sem rolagem lateral da página.
- Na entrega 1 não existe botão "Ver todos".

### Pendências no `TODO.md`

A implementação acrescenta, sem apagar o que já existe, uma lista por card: conferir o que fiz, resultado, tecnologias, imagem autorizada e endereço público. Inclui também: conferir se os quatro continuam em produção e acrescentar os próximos projetos. O `TODO.md` é ignorado pelo git, então a lista fica só na máquina do Conan.

### Estudos e certificados

- Substitui a chamada de estudos atual e fica logo abaixo das recomendações.
- **Esquerda**, cartão em cor de destaque: "Como estou estudando", o livro atual com capa e o projeto `payments`, lidos dos dados de estudo já existentes, com link para a seção completa na página "Sobre". O `payments` aparece como projeto de estudo em andamento.
- **Direita**: seis certificados e o botão "Ver todos", que abre a página de certificados.
- Os seis são escolhidos nos dados, com no máximo um da Anthropic. Seleção inicial:
  1. Análise e Desenvolvimento de Sistemas (UNIASSELVI)
  2. Palestrante no 1° Encontro de Tecnologia das Defensorias Públicas da Região Sul
  3. Introduction to Model Context Protocol (Anthropic)
  4. Fundamentos de Cloud Computing, AWS (Full Cycle)
  5. Docker para produção (Full Cycle)
  6. Banco de dados relacionais e SQL (Full Cycle)

### Rodapé

- A lista de páginas passa a ter Início, Sobre, Projetos, Certificados e Livros, com "Projetos" seguindo o mesmo destino do menu.

### Entrega 2: página "Projetos"

- Sai o bloqueio de manutenção em produção. O componente de manutenção e a variável de ambiente só são removidos se nada mais os usar; a documentação do projeto é atualizada.
- A página mostra primeiro os projetos web em produção, depois os do GitHub.
- `payments` e `corslab` ganham descrição e tecnologias. `payments` usa o texto já existente nos dados de estudo; aparece com um selo visível "Em andamento", deixa claro que é estudo e não cita Kubernetes; o texto de `corslab` é escrito a partir do repositório e aprovado pelo Conan.
- SIES, ATOS, Remunera.ai e Busca Filhote entram só depois de o Conan confirmar que estão no ar.
- Menu, busca e rodapé voltam a apontar para a página, e a seção da página inicial ganha "Ver todos".

### Gerais

- Textos fixos ficam nas mensagens; conteúdo fica nos dados do site.
- Preferir componentes de servidor; interatividade só onde necessário.
- O `AGENTS.md` é atualizado onde descrever algo que mudou.

## Testing Decisions

- **Sem testes automatizados.** O projeto só os aceita nos módulos puros do leitor, e esta mudança não altera esses módulos. Nenhum ponto de teste novo é criado.
- Verificar com `pnpm check`, `pnpm typecheck`, `pnpm test` (para garantir que nada do leitor quebrou) e `pnpm build`.
- Conferência manual, pelo comportamento visível:
  - Todas as páginas, incluindo leitor, 404 e erro, em celular, tablet e computador, sem rolagem lateral.
  - Contraste, logos, capas e nomes de empresas no tema escuro.
  - Header: item ativo, dicas, menu do celular, som de tecla e escolha de switch.
  - Busca: atalhos, lupa, acentos, sem resultados, só com teclado, ida a uma seção a partir de outra página.
  - "Projetos" chegando à seção a partir de todas as páginas.
  - Cards com e sem imagem, tecnologias e endereço.
  - Menos movimento ativado no sistema.
  - Prévia de compartilhamento e ícone da aba.

## Out of Scope

- Currículo em PDF, porque muda conforme a vaga.
- Botão de copiar e-mail no topo (a ação existe só na busca).
- Linha do tempo da carreira.
- Relógio e botão "Contato" no header.
- Tema claro ou troca de temas.
- Busca dentro de livros, certificados ou projetos.
- Mudanças no conteúdo das experiências e das recomendações.
- Agendador Online e Homepage DPESC, ainda marcados como "Em breve" no LinkedIn. A Biblioteca de Identidade Visual, por não ser um sistema web.
- Versão em inglês.

## Further Notes

- Pontos definidos na escrita, fáceis de trocar: os textos iniciais dos quatro cards, a seleção dos seis certificados e os valores exatos das cores.
- O portfólio de referência é público: `https://github.com/kaiocesar0/Portfolio`. Serve de inspiração visual; textos e desenhos devem ser próprios.
