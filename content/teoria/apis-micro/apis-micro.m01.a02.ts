import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'apis-micro.m01.a02',
  resumo:
    'Projeto de API: rotas no plural, filtros, ordenação, paginação por deslocamento e cursor, validação no servidor, erros padronizados 400 422, versionamento, OpenAPI, documentação',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma API é um produto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem usa sua API é um **cliente**, mesmo que seja outro time da empresa. Uma API bem projetada é **previsível**: quem aprendeu um endpoint adivinha como os outros funcionam. Isso reduz dúvidas, retrabalho e chamados. O projeto cuida de **rotas**, **parâmetros**, **validação**, **erros**, **paginação** e **versões**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como a **sinalização de um aeroporto**: padrões iguais em todos os terminais fazem o passageiro se virar sozinho, mesmo em um aeroporto novo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Decisão', 'Boa prática', 'Exemplo'],
              linhas: [
                ['Rotas', 'substantivos no plural, hierarquia clara', '/clientes/42/pedidos'],
                ['Filtros', 'parâmetros na URL', '/pedidos?status=pago'],
                ['Ordenação', 'parâmetro padronizado', '?ordem=-data'],
                ['Paginação', 'página e tamanho, ou cursor', '?pagina=2&tamanho=20'],
                ['Versão', 'na rota ou no cabeçalho', '/v1/clientes'],
              ],
              legenda: 'Escolha padrões e **repita em todos os endpoints**.',
            },
          ],
        },
        {
          titulo: 'Validação e erros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O servidor deve **validar tudo** que recebe: tipo, tamanho, formato e regras de negócio. A resposta de erro precisa ser **clara** e **padronizada**, com status **400** (pedido inválido) ou **422** (dados não processáveis), um **código** e a **lista de campos** com problema.',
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
          titulo: 'Paginação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como funciona', 'Vantagem', 'Cuidado'],
              linhas: [
                [
                  'Deslocamento',
                  'página e tamanho',
                  'simples, permite pular páginas',
                  'pode repetir ou perder itens se os dados mudam',
                ],
                [
                  'Cursor',
                  'marcador do último item visto',
                  'estável em dados que mudam',
                  'não permite pular direto para a página 50',
                ],
              ],
              legenda: 'Devolva também o **total** ou um indicador de que há **mais páginas**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function paginar(lista, pagina, tamanho) {\n  const inicio = (pagina - 1) * tamanho;\n  return lista.slice(inicio, inicio + tamanho);\n}\nconsole.log(paginar([1, 2, 3, 4, 5, 6, 7], 2, 3));\nconsole.log(paginar([1, 2, 3], 5, 2));',
              legenda:
                'A conta é sempre **(página − 1) × tamanho**. Páginas além do fim devolvem uma lista vazia.',
            },
          ],
        },
        {
          titulo: 'Validação na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function validar(cliente) {\n  const erros = [];\n  if (!cliente.nome) erros.push("nome obrigatorio");\n  if (!cliente.email.includes("@")) erros.push("email invalido");\n  return erros;\n}\nconsole.log(validar({ nome: "", email: "sem-arroba" }));',
              legenda: 'Juntar **todos os erros** de uma vez poupa várias tentativas ao usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Nunca confie só na validação do formulário: o cliente pode ser **contornado** e a API pode ser chamada por outros programas.',
            },
          ],
        },
        {
          titulo: 'Versionamento e documentação',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Versão** na rota (`/v1`) facilita a convivência de versões antigas e novas.',
                'Mudanças **compatíveis** (campo novo opcional) não exigem nova versão; as **incompatíveis** exigem.',
                'Documente com o padrão **OpenAPI**: gera páginas de teste e clientes automáticos.',
                'Mantenha **exemplos reais** de requisição e resposta.',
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
          titulo: 'Resposta de erro padronizada',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'POST /clientes   (FICTÍCIO)\n{ "nome": "", "email": "sem-arroba" }\n\n-> 422 Unprocessable Entity\n{ "erro": "validacao",\n  "campos": [ {"campo": "nome", "mensagem": "obrigatório"},\n              {"campo": "email", "mensagem": "formato inválido"} ] }',
              legenda:
                'Mesmo formato em **todos** os endpoints: o cliente trata os erros em um único lugar.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os endpoints', texto: 'Quais recursos e ações existem.' },
                {
                  titulo: 'Padronize os parâmetros',
                  texto: 'Filtros, ordem e paginação iguais em todos.',
                },
                { titulo: 'Escreva as validações', texto: 'Regras por campo.' },
                { titulo: 'Padronize os erros', texto: 'Status, código e campos.' },
                { titulo: 'Documente e versione', texto: 'Exemplos e versão na rota.' },
              ],
            },
          ],
        },
        {
          titulo: 'Revisão de um projeto de API',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Todas as rotas seguem o **mesmo padrão de nomes**?',
                'Listas grandes têm **paginação e limite máximo**?',
                'Erros seguem **um só formato**?',
                'Há **exemplos** para cada endpoint?',
                'Mudanças incompatíveis passam por **nova versão**?',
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
              texto: '**Listas sem limite**: um cliente pede tudo e derruba o servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudar a resposta sem avisar** e quebrar quem já usava a API.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mensagens de erro com detalhes internos**, como trechos de SQL ou caminhos de arquivos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cada endpoint com um estilo**: quem integra perde tempo e erra mais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais** em URLs (CPF, e-mail) aparecem em logs: prefira o corpo ou identificadores opacos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: compatibilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Adicionar um **campo novo opcional** costuma ser **compatível**: quem não o conhece simplesmente o ignora. Remover ou renomear um campo, mudar um tipo ou tornar um campo obrigatório é **incompatível**. Uma política comum é **avisar com antecedência**, manter a versão antiga por um período e só então desligá-la. Cabeçalhos como `Deprecation` e mensagens na documentação ajudam a comunicar a mudança.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Como você **paginaria** uma lista que muda o tempo todo? Com cursor.',
                'Quando usar **422** em vez de **400**? Quando o formato está certo mas as regras de negócio falham.',
                'O que é uma mudança **incompatível**? Uma que quebra quem já usa a API.',
              ],
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Projete as rotas de uma biblioteca: livros, autores e empréstimos, com filtros por autor e por situação.',
                'Defina a paginação: qual o **tamanho padrão** e o **máximo**? O que acontece se alguém pedir 100 mil itens?',
                'Escreva a resposta de erro para um empréstimo sem o campo obrigatório do livro.',
                'Decida o que muda na **versão 2** e o que pode entrar na versão 1 sem quebrar ninguém.',
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Ao terminar, releia o desenho como se fosse **outra pessoa** integrando pela primeira vez: onde ela teria dúvida? Cada dúvida encontrada agora é um chamado de suporte a menos depois.',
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
                ['Rotas', 'plural, hierarquia clara'],
                ['Paginação', 'deslocamento ou cursor'],
                ['Validação', 'sempre no servidor'],
                ['Erros', 'formato padronizado e status 4xx'],
                ['Versão', '/v1 protege quem já usa'],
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
                ['Qual a conta do início da página?', '(página − 1) × tamanho'],
                ['Onde validar?', 'no servidor'],
                ['Campo novo opcional é compatível?', 'em geral sim'],
                ['Para que serve o OpenAPI?', 'documentar e gerar testes e clientes'],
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
                'Próxima aula: **Segurança de APIs: autenticação, autorização e limites**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
