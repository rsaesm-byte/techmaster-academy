import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m02.a03',
  resumo:
    'Releases e versionamento semântico: tags, SemVer (MAJOR.MINOR.PATCH), pré-lançamentos, changelog, Conventional Commits, releases no GitHub, artefatos, publicação automatizada e política de suporte.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Números que contam uma história',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **release** é uma versão do software, nomeada e publicada, que as pessoas podem baixar, instalar ou citar. No Git, uma versão é marcada por uma **tag**, um nome fixo apontando para um commit específico (`v1.4.2`). No GitHub, a tag pode virar uma **release** com notas explicando o que mudou e arquivos anexos (instaladores, pacotes). Os números da versão devem **comunicar** o impacto da mudança, e é para isso que existe o **versionamento semântico**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Funciona como as **edições de um livro**: a "2ª edição revista" avisa que há mudanças relevantes; a "reimpressão corrigida" avisa que só foram consertados erros de digitação.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Quando aumenta', 'Exemplo'],
              linhas: [
                [
                  'MAJOR (X.0.0)',
                  'mudança **incompatível** com o uso anterior',
                  'remover um comando; mudar o formato de um arquivo',
                ],
                [
                  'MINOR (1.X.0)',
                  'funcionalidade **nova**, compatível',
                  'novo relatório; novo parâmetro opcional',
                ],
                ['PATCH (1.4.X)', '**correção** de erro, compatível', 'arrumar um cálculo errado'],
              ],
              legenda:
                'Exemplo: `2.5.1` → corrigir bug = `2.5.2`; novo recurso = `2.6.0`; quebra de compatibilidade = `3.0.0`.',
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
          titulo: 'Regras do SemVer',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Detalhe'],
              linhas: [
                ['formato `MAJOR.MINOR.PATCH`', 'três números inteiros separados por pontos'],
                [
                  'zerar os da direita',
                  'ao subir o MINOR, o PATCH volta a 0; ao subir o MAJOR, os dois voltam a 0',
                ],
                ['versão `0.y.z`', 'desenvolvimento inicial: qualquer coisa pode mudar'],
                ['`1.0.0`', 'define a API pública estável'],
                ['pré-lançamento', '`1.0.0-alpha.1`, `1.0.0-beta.2`, `1.0.0-rc.1`'],
                ['metadados de build', '`1.0.0+20260105`; não afetam a precedência'],
                ['versão publicada é imutável', 'corrigiu? publique uma nova'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quem usa sua biblioteca pode escrever "compatível com 2.x" e confiar que atualizações MINOR e PATCH não quebrarão o que já funciona. Esse acordo só vale se **você o respeitar**.',
            },
          ],
        },
        {
          titulo: 'Tags: marcando o momento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Comando', 'Observação'],
              linhas: [
                ['leve', '`git tag v1.2.0`', 'só um nome apontando para o commit'],
                [
                  'anotada (recomendada)',
                  '`git tag -a v1.2.0 -m "Versão 1.2.0"`',
                  'guarda autor, data e mensagem',
                ],
                ['assinada', '`git tag -s v1.2.0`', 'confirma a autoria com chave GPG'],
                ['enviar', '`git push origin v1.2.0`', 'tags não vão no push comum'],
                ['listar', '`git tag -l "v1.*"`', ''],
              ],
            },
          ],
        },
        {
          titulo: 'Changelog e mensagens que viram versão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **changelog** (`CHANGELOG.md`) é o histórico legível das mudanças por versão, escrito para **pessoas** (não é o `git log`). O formato "Keep a Changelog" agrupa as entradas em **Adicionado**, **Alterado**, **Obsoleto**, **Removido**, **Corrigido** e **Segurança**. Com a convenção **Conventional Commits** (`feat:`, `fix:`, `feat!:` ou `BREAKING CHANGE:`), ferramentas conseguem calcular a próxima versão e gerar o changelog automaticamente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prefixo do commit', 'Efeito na versão'],
              linhas: [
                ['`fix: corrige cálculo do total`', 'PATCH'],
                ['`feat: adiciona exportação para CSV`', 'MINOR'],
                ['`feat!: muda o formato do arquivo de saída`', 'MAJOR'],
                ['`docs:`, `chore:`, `test:`, `refactor:`', 'normalmente nenhuma'],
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
          titulo: 'Publicando uma release',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Garanta que o `main` está verde', texto: 'Testes e checks passando.' },
                {
                  titulo: 'Escolha o número',
                  texto:
                    'Decida entre MAJOR, MINOR ou PATCH pelo impacto das mudanças desde a última versão.',
                },
                {
                  titulo: 'Atualize o changelog e a versão',
                  texto: 'No `CHANGELOG.md` e, se houver, em `pyproject.toml` ou `package.json`.',
                },
                {
                  titulo: 'Crie a tag anotada e envie',
                  texto: '`git tag -a v1.3.0 -m "..."` e `git push origin v1.3.0`.',
                },
                { titulo: 'Crie a release no GitHub', texto: 'Com as notas e os arquivos anexos.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'git tag -a v1.3.0 -m "Versão 1.3.0"\ngit push origin v1.3.0\ngh release create v1.3.0 --title "v1.3.0" --notes-file NOTAS.md dist/pacote-1.3.0.zip',
              legenda: 'O `gh release create` cria a release e anexa arquivos em um só comando.',
            },
          ],
        },
        {
          titulo: 'Publicação automatizada por tag',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'name: Release\non:\n  push:\n    tags: ["v*.*.*"]\npermissions:\n  contents: write\njobs:\n  publicar:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./build.sh\n      - uses: softprops/action-gh-release@v2\n        with:\n          files: dist/*\n          generate_release_notes: true',
              legenda:
                'Ao enviar uma tag `v1.3.0`, o workflow gera os arquivos e cria a release com notas automáticas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo de changelog',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '## [1.3.0] - 2026-02-10\n### Adicionado\n- Exportação do relatório em CSV.\n### Corrigido\n- Chamados fechados no último dia do mês não apareciam no relatório (#42).\n\n## [1.2.1] - 2026-01-20\n### Corrigido\n- Erro ao abrir arquivos com acentos no nome.',
              legenda:
                'Cada versão tem data e entradas agrupadas, escritas do ponto de vista de quem usa.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Versionar é o que permite perguntar "em qual versão isso quebrou?" e responder "na 2.3.0; a 2.2.4 funciona". Em equipes, a versão associada a cada implantação ajuda a rastrear problemas e a fazer **rollback** com segurança. Para quem publica ferramentas internas ou bibliotecas, números honestos e um changelog claro poupam muito suporte: os usuários sabem se podem atualizar sem medo e o que vão ganhar com isso.',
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
                '**Quebrar compatibilidade em uma versão PATCH ou MINOR:** destrói a confiança no versionamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mover uma tag já publicada** para outro commit: quem usou aquela versão passa a ter algo diferente. Publique uma nova versão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer de enviar as tags** (`git push` comum não as envia).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Changelog igual ao `git log`:** cheio de "ajustes" e hashes; ninguém entende.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versão só no repositório e não no software:** o programa diz "1.0" enquanto a tag é "1.5".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Release sem testes:** a versão não é só um número, é uma promessa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Não existe versão "pequena demais" para ser nomeada.** Deixe um rastro claro do que foi para produção e quando.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um script de automação usado por vários times mudou o nome de um parâmetro. Como a mudança quebrava chamadas antigas, foi publicado como `2.0.0`, com uma seção "Migração" no changelog explicando a troca. Os times que não podiam atualizar logo continuaram na `1.x`, que ainda recebia correções (`1.4.3`). Ninguém foi pego de surpresa, e a atualização foi planejada, e não um incidente numa sexta à tarde.',
            },
          ],
        },
        {
          titulo: 'Por dentro: versionamento de calendário e outras escolhas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'SemVer é o mais comum para bibliotecas e APIs, mas não é o único. Muitos produtos usam **CalVer** (versionamento por calendário, como `2026.02` ou `26.2.1`), útil quando o importante é **quando** foi publicado, como em sistemas operacionais e ferramentas com lançamentos periódicos. APIs web costumam expor a versão **na rota** (`/v1/`, `/v2/`) para conviver com clientes antigos. O essencial é qualquer que seja o esquema: **ser consistente, documentar a regra e comunicar mudanças que quebram**.',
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
                ['Tag', 'nome fixo para um commit'],
                ['SemVer', 'MAJOR.MINOR.PATCH'],
                ['MAJOR', 'quebra compatibilidade'],
                ['MINOR', 'recurso novo compatível'],
                ['PATCH', 'correção compatível'],
                ['Changelog', 'histórico legível por versão'],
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
                ['O que é uma tag no Git?', 'um nome fixo que aponta para um commit específico'],
                ['Quando subir o MAJOR?', 'quando a mudança for incompatível com o uso anterior'],
                ['Passar de 1.4.2 com um recurso novo gera qual versão?', '1.5.0'],
                [
                  'Por que não mover uma tag publicada?',
                  'quem já usou aquela versão passaria a ter outro conteúdo',
                ],
                [
                  'O que são Conventional Commits?',
                  'convenção de mensagens que permite calcular versão e changelog automaticamente',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **GitHub Pages, README e portfólio**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
