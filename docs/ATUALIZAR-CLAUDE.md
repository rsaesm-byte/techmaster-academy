# Como atualizar o curso de Claude

**Comando do Rick: "atualizar matéria Claude".** Ao receber esse comando, a rotina abaixo é feita por inteiro, sem
perguntar: pesquisar nas fontes oficiais, acrescentar só o que é novo, ajustar as aulas que ficaram
desatualizadas, rodar os testes, publicar e contar o que entrou (e o que foi conferido e continua igual).

O curso `claude` tem uma aba **Atualizações** na trilha. Os itens ficam em `src/content/novidades.ts`.

1. Pesquise a novidade em fontes oficiais: notas de versão da plataforma
   (platform.claude.com/docs/en/release-notes/overview), CHANGELOG do Claude Code (GitHub
   anthropics/claude-code) e a documentação.
2. Acrescente um item em `NOVIDADES.claude` com `id` único, `data` do anúncio, `tag`, título, resumo,
   passos de **como usar**, a `fonte` (link oficial) e `verificadoEm` (dia da conferência).
3. Não copie texto da fonte: escreva com as suas palavras e confira nomes de modelos, preços e cabeçalhos.
4. Se a novidade muda o que uma aula ensina (por exemplo, preços ou o modelo recomendado), ajuste também a
   aula em `content/claude/`.
5. Rode `npm run check` (o teste valida datas, links https e passos) e publique.

## Módulo 3 (visual, efeitos e animações)

As aulas `claude.m03.*` (`content/claude/c01` a `c12`) falam de tendências e de recursos de navegador, que mudam.
A cada atualização:

- Confira na MDN o suporte de View Transitions, animações guiadas por rolagem e `prefers-reduced-motion`, e
  ajuste o texto das aulas se o suporte mudou (hoje a MDN não traz tabela de suporte para os dois primeiros).
- Acrescente em `novidades.ts` as tendências novas de design (com fonte e data), sem copiar texto.
- Mantenha o grupo de estudo `claude-completo` (`src/content/grupos.ts`) coerente com as disciplinas do curso.
- O orçamento de aulas está perto do limite (1300 KB): se faltar espaço, corte conteúdo, não aumente o limite.
