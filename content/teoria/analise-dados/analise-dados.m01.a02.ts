import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'analise-dados.m01.a02',
  resumo:
    'Limpeza de dados: valores ausentes, remoção de duplicatas, normalização de texto, espaços, maiúsculas e minúsculas, padronização de datas e números, tipos, erros de digitação, tratamento de ausentes por remoção ou imputação e registro das transformações.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Arrumar a casa antes de analisar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dados reais chegam **sujos**: células vazias, linhas repetidas, "SP" e "sp " e "São Paulo" para o mesmo lugar, datas em formatos diferentes, números escritos como texto. Analistas costumam gastar **grande parte do tempo** nesta etapa, e com razão: **uma média calculada sobre dados sujos é uma média errada**. A limpeza deve ser **sistemática, reproduzível e documentada**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **faxina antes de montar a mesa**: tirar o que está repetido, tapar o que falta, padronizar os talheres. Se você começar a servir com tudo bagunçado, ninguém confia no jantar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Exemplo', 'Tratamento comum'],
              linhas: [
                ['Valor ausente', 'horas = vazio', 'remover, preencher ou sinalizar'],
                ['Duplicata', 'mesmo chamado duas vezes', 'remover repetições pela chave'],
                ['Espaços sobrando', '"Senha "', 'remover espaços das pontas (trim)'],
                ['Maiúsculas/minúsculas', '"VPN", "vpn"', 'padronizar caixa'],
                ['Formato de data', '"03/04/2025" x "2025-04-03"', 'converter para um padrão'],
                ['Número como texto', '"1.234,50"', 'converter com cuidado'],
                ['Valores impossíveis', 'idade 200, tempo −5', 'investigar e corrigir ou remover'],
                ['Variações do mesmo valor', '"SP", "S. Paulo"', 'mapear para um valor padrão'],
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
          titulo: 'Valores ausentes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de falta', 'Significa', 'Cuidado'],
              linhas: [
                [
                  'Completamente aleatória',
                  'o motivo da falta não tem relação com nada',
                  'remover causa pouca distorção',
                ],
                [
                  'Dependente de outra variável',
                  'faltam mais em certo grupo',
                  'remover pode enviesar',
                ],
                [
                  'Informativa',
                  'a falta tem significado (campo opcional não preenchido)',
                  'a falta pode ser uma categoria "não informado"',
                ],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Quando usar', 'Risco'],
              linhas: [
                ['Remover linhas', 'poucas faltas, aleatórias', 'perder dados e criar viés'],
                ['Remover coluna', 'quase tudo vazio', 'perder uma variável possivelmente útil'],
                [
                  'Preencher com média/mediana',
                  'variável numérica, poucas faltas',
                  'reduz a variação; mediana é mais robusta',
                ],
                [
                  'Preencher com a categoria mais frequente ou "Desconhecido"',
                  'categórica',
                  'pode esconder o padrão',
                ],
                [
                  'Sinalizar com uma coluna "faltava"',
                  'a falta é informativa',
                  'aumenta complexidade',
                ],
                ['Buscar o dado na origem', 'sempre que possível', 'esforço'],
              ],
              legenda:
                'Antes de preencher, pergunte: **por que está faltando?** Zero e vazio não são a mesma coisa.',
            },
          ],
        },
        {
          titulo: 'Duplicatas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duplicatas surgem de exportações repetidas, cadastros duplos e junções (*joins*) mal feitas. Defina a **chave** que identifica um registro único (ex.: número do chamado). **Duplicata exata** repete todas as colunas; **duplicata parcial** repete só a chave, com versões diferentes (nesses casos, escolha a **mais recente** ou a mais completa, e documente).',
            },
          ],
        },
        {
          titulo: 'Padronização de texto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Exemplo', 'Resultado'],
              linhas: [
                ['trim (aparar)', '"  Senha "', '"Senha"'],
                ['minúsculas/maiúsculas', '"VPN"', '"vpn"'],
                ['remover acentos (quando necessário)', '"Informação"', '"Informacao"'],
                ['unificar sinônimos', '"Wi-Fi", "wifi", "WiFi"', '"wifi"'],
                ['converter datas', '"31/12/2025"', '2025-12-31'],
                ['converter números', '"1.234,50"', '1234.50'],
              ],
              legenda:
                'Cuidado com o **separador decimal**: no Brasil, vírgula decimal e ponto de milhar; em outros países, o contrário.',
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
          titulo: 'Limpeza em Python (sem bibliotecas)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'registros = [\n    {"id": 1, "categoria": "Senha ",     "horas": "2"},\n    {"id": 2, "categoria": "senha",      "horas": "1,5"},\n    {"id": 2, "categoria": "senha",      "horas": "1,5"},   # duplicata\n    {"id": 3, "categoria": "  VPN",      "horas": ""},      # falta\n    {"id": 4, "categoria": "Impressora", "horas": "3"},\n]\n\ndef limpar_horas(valor):\n    valor = valor.strip().replace(",", ".")\n    return float(valor) if valor else None\n\nvistos = set()\nlimpos = []\nfor r in registros:\n    if r["id"] in vistos:          # duplicata pela chave\n        continue\n    vistos.add(r["id"])\n    limpos.append({\n        "id": r["id"],\n        "categoria": r["categoria"].strip().lower(),\n        "horas": limpar_horas(r["horas"]),\n    })\n\ncom_horas = [r["horas"] for r in limpos if r["horas"] is not None]\nprint(limpos)\nprint("Faltas:", sum(1 for r in limpos if r["horas"] is None), "| horas válidas:", com_horas)',
              legenda:
                'O código remove a duplicata pela chave, apara os espaços, padroniza a caixa, converte vírgula decimal e mantém a falta como `None` em vez de inventar um valor. Dados fictícios; não executado aqui.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Mantenha **dois arquivos**: o bruto (intocado) e o limpo. E guarde o **script**: assim a limpeza pode ser repetida quando chegarem dados novos.',
            },
          ],
        },
        {
          titulo: 'Roteiro de limpeza',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Copie o dado bruto', texto: 'Nunca trabalhe sobre o original.' },
                { titulo: 'Corrija os tipos', texto: 'Números, datas, textos.' },
                { titulo: 'Padronize os textos', texto: 'trim, caixa, sinônimos.' },
                { titulo: 'Remova duplicatas', texto: 'Pela chave definida.' },
                { titulo: 'Trate as faltas', texto: 'Escolha e justifique a estratégia.' },
                {
                  titulo: 'Valide faixas e regras',
                  texto: 'Mínimos, máximos, datas futuras, valores negativos.',
                },
                {
                  titulo: 'Registre o que foi feito',
                  texto: 'Quantas linhas mudaram, quantas foram removidas e por quê.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Registro das transformações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'LOG DE LIMPEZA - chamados_jan.csv\nLinhas originais: 1.240\n- Duplicatas removidas (mesmo id): 18\n- Categorias padronizadas: 7 variações → 4 valores\n- Horas com vírgula convertidas: 212\n- Horas ausentes mantidas como vazias: 31 (2,5%) - excluídas só da média de horas\n- Registros com data futura removidos: 2 (erro de sistema)\nLinhas finais: 1.220',
              legenda:
                'O log permite que outra pessoa **refaça e confira** o trabalho. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você aprende a limpar dados com disciplina, ganha **confiança** nos próprios resultados e **credibilidade** com quem os usa. Em equipes, é comum haver um **dicionário de dados** (o que significa cada coluna, formatos e valores válidos) e regras de qualidade automáticas, que avisam quando algo sai do padrão.',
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
                '**Apagar linhas com falta sem pensar:** pode eliminar justamente um grupo importante (ex.: todos os chamados de uma unidade).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Preencher faltas com zero:** zero é um valor; vazio é desconhecido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Remover "outliers" automaticamente:** podem ser o achado mais importante (fraude, falha).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudar o dado bruto:** perde-se a origem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Duplicata mal definida:** apagar registros legítimos parecidos (dois chamados diferentes do mesmo usuário no mesmo dia).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Erros de formato de data** (dia e mês trocados): "04/03" é 4 de março ou 3 de abril?',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Limpar à mão em planilhas sem registro:** impossível reproduzir.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Imputação não cria informação:** preencher faltas com a média deixa os números "mais bonitos", mas a incerteza continua. Informe quantos valores foram preenchidos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um relatório mostrou que o tempo médio de resolução havia **caído 30%** em um mês. Ao revisar, o analista viu que uma mudança no sistema passou a **registrar 0 horas** nos chamados sem tempo informado. Esses zeros entraram na média. Depois de tratar zero como **ausente**, a queda real era de 4%. A limpeza evitou uma conclusão (e uma comemoração) errada.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ferramentas e abordagens',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para volumes pequenos, planilhas bastam; para repetir e auditar, usam-se **scripts** (Python com **pandas**, R, SQL) e ferramentas de **ETL/ELT** (extração, transformação e carga) que automatizam a limpeza em pipelines. Há técnicas avançadas de imputação (por vizinhos, modelos, imputação múltipla) e de **deduplicação aproximada** (*fuzzy matching*, para achar "Jõao Silva" e "Joao da Silva"). Boas práticas de **engenharia de dados** incluem testes automáticos de qualidade (ex.: "nenhuma data no futuro", "id único", "percentual de faltas abaixo de 5%") que **barram** dados ruins antes de chegar aos relatórios.',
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
                ['Faltas', 'entender o motivo; remover, preencher ou sinalizar'],
                ['Duplicatas', 'definir a chave'],
                ['Texto', 'trim, caixa, sinônimos'],
                ['Formatos', 'datas e números'],
                ['Bruto intocado', 'e log das transformações'],
                ['Zero ≠ vazio', 'não preencher sem critério'],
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
                ['Zero e vazio são a mesma coisa?', 'não: zero é um valor; vazio é desconhecido'],
                ['Como achar duplicatas?', 'pela chave que identifica o registro único'],
                [
                  'Por que não limpar o arquivo original?',
                  'para preservar a origem e permitir refazer',
                ],
                ['O que é imputação?', 'preencher valores ausentes com uma estimativa'],
                ['Por que registrar o log de limpeza?', 'para reprodutibilidade e auditoria'],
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
                'Próxima aula: **Resumir com média, mediana e outliers**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
