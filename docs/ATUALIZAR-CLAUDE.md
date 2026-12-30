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
