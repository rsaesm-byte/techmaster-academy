import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m03.a05',
  resumo:
    'Projeto do app de tarefas, parte 5: testes automatizados das funções puras, organização do projeto, qualidade com ESLint e Prettier, build com Vite, publicação no GitHub Pages e checklist final de entrega.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do código que funciona ao projeto entregue',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Seu app funciona na sua máquina. **Entregar** é outra etapa: provar que funciona (testes), manter o código limpo (lint e formatação), empacotar para a produção (build) e publicar (deploy). Esse conjunto é o **fluxo profissional**, e cada peça pode ser automatizada para rodar a cada alteração.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Testes automatizados são uma **rede de segurança**: permitem mudar o código sem medo. Como você escreveu o estado como **funções puras**, testá-las é a parte mais fácil do projeto.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Teste unitário', texto: 'Verifica uma função isolada.' },
                {
                  termo: 'Vitest / Jest',
                  texto: 'Ferramentas para escrever e rodar testes em JavaScript.',
                },
                {
                  termo: 'Lint',
                  texto: 'Análise automática que aponta erros e más práticas (ESLint).',
                },
                { termo: 'Build / Deploy', texto: 'Empacotar o app e publicá-lo.' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Preparando o projeto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'npm create vite@latest tarefas -- --template vanilla\ncd tarefas\nnpm install\nnpm install -D vitest eslint prettier\n# em package.json, "scripts": { "test": "vitest run", "lint": "eslint .", "build": "vite build" }',
              legenda:
                'O **Vite** serve o app em desenvolvimento com recarga instantânea e gera o pacote otimizado para produção.',
            },
          ],
        },
        {
          titulo: 'Escrevendo testes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// estado.test.js\nimport { describe, it, expect } from "vitest";\nimport { adicionar, alternar, remover, tarefasVisiveis, resumo } from "./estado.js";\n\nconst vazio = { tarefas: [], filtro: "todas", proximoId: 1 };\n\ndescribe("adicionar", () => {\n  it("cria a tarefa com id sequencial e título aparado", () => {\n    const e = adicionar(vazio, "  Estudar  ");\n    expect(e.tarefas).toHaveLength(1);\n    expect(e.tarefas[0]).toMatchObject({ id: 1, titulo: "Estudar", feita: false });\n    expect(e.proximoId).toBe(2);\n  });\n  it("ignora título vazio", () => {\n    expect(adicionar(vazio, "   ")).toBe(vazio);\n  });\n  it("não altera o estado original", () => {\n    adicionar(vazio, "X");\n    expect(vazio.tarefas).toHaveLength(0);\n  });\n});\n\ndescribe("filtros e resumo", () => {\n  it("filtra pendentes e conta", () => {\n    let e = adicionar(adicionar(vazio, "A"), "B");\n    e = alternar(e, 1);\n    expect(tarefasVisiveis({ ...e, filtro: "pendentes" })).toHaveLength(1);\n    expect(resumo(e)).toEqual({ total: 2, feitas: 1, pendentes: 1 });\n  });\n});',
              legenda:
                'Um bom teste tem **nome que descreve o comportamento**, prepara os dados (Arrange), executa (Act) e verifica (Assert).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Verificação', 'Para que serve'],
              linhas: [
                ['toBe(x)', 'igualdade estrita (mesma referência para objetos)'],
                ['toEqual(x)', 'igualdade de conteúdo'],
                ['toMatchObject(x)', 'contém ao menos estes campos'],
                ['toHaveLength(n)', 'tamanho de lista'],
                ['toThrow()', 'espera que a função lance erro'],
              ],
            },
          ],
        },
        {
          titulo: 'Qualidade automática',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'O que faz'],
              linhas: [
                ['ESLint', 'aponta variáveis não usadas, `==`, código suspeito'],
                ['Prettier', 'formata tudo igual, sem discussão de estilo'],
                ['TypeScript (opcional)', 'tipos verificados antes de rodar'],
                ['Vitest', 'roda os testes, com modo de observação'],
                ['GitHub Actions', 'executa tudo a cada push, na nuvem'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Testando também o armazenamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { describe, it, expect, beforeEach } from "vitest";\nimport { salvar, carregar } from "./armazenamento.js";\n\nbeforeEach(() => localStorage.clear());      // ambiente de teste com DOM (jsdom)\n\ndescribe("armazenamento", () => {\n  it("devolve estado vazio quando nada foi salvo", () => {\n    expect(carregar().tarefas).toEqual([]);\n  });\n  it("ida e volta preserva os dados", () => {\n    const e = { tarefas: [{ id: 1, titulo: "A", feita: false }], filtro: "todas", proximoId: 2 };\n    salvar(e);\n    expect(carregar()).toEqual(e);\n  });\n  it("ignora JSON corrompido", () => {\n    localStorage.setItem("tarefas:v1", "{quebrado");\n    expect(carregar().tarefas).toEqual([]);\n  });\n});',
              legenda:
                'Testar o caminho **de erro** (dado corrompido) é tão importante quanto o caminho feliz.',
            },
          ],
        },
        {
          titulo: 'Publicando no GitHub Pages',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Repositório',
                  texto: 'Crie um repositório no GitHub e envie o projeto (`git push`).',
                },
                {
                  titulo: 'Base do site',
                  texto:
                    'No `vite.config.js`, defina `base: "/nome-do-repositorio/"` para os caminhos funcionarem em subpasta.',
                },
                {
                  titulo: 'Workflow',
                  texto:
                    'Um arquivo em `.github/workflows` roda `npm ci`, `npm test`, `npm run build` e publica a pasta `dist`.',
                },
                {
                  titulo: 'Ativar Pages',
                  texto: 'Nas configurações do repositório, escolha GitHub Actions como fonte.',
                },
                { titulo: 'Conferir', texto: 'Abra o endereço publicado e teste no celular.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Faça o **deploy depender dos testes**: se algum falhar, nada é publicado. É assim que equipes evitam subir código quebrado.',
            },
          ],
        },
        {
          titulo: 'Checklist final de entrega',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Pronto quando'],
              linhas: [
                ['Funciona', 'adicionar, concluir, remover, filtrar, salvar'],
                ['Estados de tela', 'vazio, carregando e erro tratados'],
                ['Testes', 'cobrem as ações, os filtros e o armazenamento'],
                ['Lint e formatação', 'sem erros nem avisos'],
                ['Acessibilidade', 'usável só com teclado; rótulos corretos; contraste adequado'],
                ['Segurança', '`textContent` em dados do usuário; nenhum segredo no código'],
                ['Documentação', 'README com o que é, como rodar, testar e publicar'],
                ['Publicação', 'endereço público funcionando'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes que dependem de ordem, de data ou de aleatoriedade.** Ficam instáveis. Fixe o relógio (`vi.useFakeTimers`) ou injete o valor no lugar de chamar `new Date()` dentro da função.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testar a implementação, não o comportamento.** Se o teste quebra ao renomear uma variável interna, ele está acoplado demais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Caminhos errados no deploy.** Sem `base` correto, o site publicado carrega em branco, porque os arquivos são procurados na raiz do domínio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Commitar `node_modules` ou segredos.** Use `.gitignore` e variáveis de ambiente; revogue qualquer chave que vazar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cobertura alta não é qualidade.** Uma linha pode ser executada sem que nada seja verificado. Prefira **poucos testes significativos** (regras de negócio e casos de borda) a muitos testes que só chamam funções.',
            },
          ],
        },
        {
          titulo: 'Por dentro: pipeline de integração contínua',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipes, o ciclo é: alterar o código, abrir um *pull request*, e a **integração contínua** (CI) roda automaticamente **lint, testes e build**. Só quando tudo passa o código é revisado e integrado; e, na **entrega contínua** (CD), vai direto para produção. Seu projeto pequeno já pode ter esse fluxo com um arquivo de workflow. O ganho é cultural: **o que está na branch principal sempre funciona**, e quem encontra um problema o encontra em minutos, não em semanas.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva o teste do bug antes de corrigi-lo (teste de regressão).',
                'Mantenha o README atualizado: ele é o cartão de visitas do projeto.',
                'Publique cedo e com frequência: pequenas entregas são mais seguras.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Vitest', 'describe, it, expect; roda com npm test'],
                ['Funções puras', 'as mais fáceis de testar'],
                ['Lint + Prettier', 'qualidade e estilo automáticos'],
                ['Vite build', 'gera a pasta dist para produção'],
                ['Pages', 'base correta e deploy após testes'],
                ['CI', 'lint, testes e build a cada alteração'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['Por que testar também JSON corrompido?', 'dados reais podem estar quebrados'],
                [
                  'Para que serve a opção base do Vite?',
                  'caminhos corretos quando o site fica em subpasta',
                ],
                ['O que é um teste de regressão?', 'teste que impede um bug corrigido de voltar'],
                ['Por que o deploy deve depender dos testes?', 'evita publicar código quebrado'],
                ['O que nunca vai para o repositório?', 'segredos e node_modules'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **JavaScript**. Publique o app de tarefas e compartilhe o link.',
                'Caminhos naturais: **SQL e bancos**, **Web (HTML e CSS)**, **Vue** e **Node.js**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
