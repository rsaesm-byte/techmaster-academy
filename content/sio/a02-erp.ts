import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sio02 = montar({
  id: 'sio.m01.a02',
  titulo: 'ERP: a empresa em um só sistema',
  objetivo:
    'Entender como o ERP integra setores em um banco de dados único e por que isso evita retrabalho.',
  pre: ['sio.m01.a01'],
  min: 30,
  diag: mc(
    'Uma venda feita no comercial precisa baixar o estoque e gerar a cobrança. Em um ERP, como isso acontece?',
    'Os módulos compartilham os mesmos dados e a venda dispara as duas ações',
    [
      [
        'Alguém digita a venda de novo em cada setor',
        'Isso é o retrabalho que o ERP busca eliminar.',
      ],
      [
        'Cada setor tem seu próprio banco e sincroniza no fim do ano',
        'Dados isolados geram divergências.',
      ],
    ],
    'ERP vem de "planejamento dos recursos da empresa": tudo integrado.',
  ),
  simples: {
    titulo: 'Um sistema, vários setores',
    texto:
      '**ERP** (Enterprise Resource Planning) é um sistema que reúne os processos da empresa em módulos: vendas, estoque, compras, financeiro, produção e recursos humanos.\n\nO segredo é o **banco de dados único**: quando o comercial registra uma venda, o estoque e o financeiro já enxergam a mesma informação, sem digitar de novo.\n\nExemplos de ERPs: SAP, TOTVS Protheus, Oracle, Odoo.',
    essencial:
      'ERP integra módulos sobre os mesmos dados, evitando digitação duplicada e divergência.',
    guiado:
      'Acompanhe um pedido no ERP:\n1. O comercial registra a venda.\n2. O estoque reserva e dá baixa nos itens.\n3. O financeiro gera a cobrança.\n4. A logística separa e entrega.\n5. Tudo aparece nos relatórios.',
    tecnico:
      'Um ERP normalmente é uma aplicação em camadas sobre um banco relacional, com módulos que compartilham tabelas mestras (clientes, produtos, fornecedores). A implantação envolve parametrização, migração de dados e adaptação dos processos (customização). Modelos de entrega: instalação local ou nuvem (SaaS). Integrações usam APIs e arquivos.',
  },
  analogia: {
    titulo: 'Cozinha de restaurante',
    texto:
      'Se o garçom, o cozinheiro e o caixa usam três cadernos diferentes, o pedido se perde. Com uma comanda única, todos veem o mesmo pedido em tempo real. O ERP é essa comanda para a empresa inteira.',
    limites: 'Um ERP é muito mais complexo e exige adaptar os processos da empresa ao sistema.',
  },
  demo: {
    titulo: 'Venda que baixa o estoque',
    instrucoes: 'Execute e mude a quantidade vendida para 20 e veja o que acontece.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const estoque = { caneta: 10, caderno: 4 };\nfunction vender(item, qtd) {\n  if ((estoque[item] ?? 0) < qtd) return "estoque insuficiente";\n  estoque[item] -= qtd;\n  return "venda ok, sobram " + estoque[item];\n}\nconsole.log(vender("caneta", 3));\nconsole.log(vender("caderno", 9));',
    },
  },
  tecnica: {
    titulo: 'Escolhendo e implantando',
    texto:
      'O principal risco de um ERP é a **implantação**: processos mal mapeados, dados migrados sujos e usuários sem treinamento. Mapeie os processos **antes** de configurar o sistema e comece por módulos prioritários.',
  },
  diagrama: {
    titulo: 'Pedido atravessando os módulos',
    nos: [
      { forma: 'inicio', texto: 'Venda registrada' },
      { forma: 'passo', texto: 'Estoque dá baixa' },
      { forma: 'decisao', texto: 'Há estoque?' },
      { forma: 'fim', texto: 'Sim: financeiro cobra e logística entrega' },
    ],
    descricao: 'Sem estoque, o ERP dispara compra ou avisa o cliente.',
  },
  exemplo: {
    titulo: 'Cliente único',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const clientes = new Map([[1, "Ana"], [2, "Bruno"]]);\nconst pedido = { cliente: 2, total: 80 };\nconsole.log(clientes.get(pedido.cliente), pedido.total);',
    },
    comentarios: [
      { linha: 1, texto: 'Cadastro mestre: cada cliente existe uma vez só.' },
      { linha: 3, texto: 'O pedido aponta para o cliente em vez de copiar os dados.' },
    ],
  },
  extra: {
    contexto:
      'Antes do ERP, cada setor tinha seu sistema e muitas planilhas. As informações divergiam e consolidar os números do mês levava dias.',
    fundamentos:
      '**Módulo:** parte do ERP para uma área (vendas, estoque).\n\n**Cadastro mestre:** registro único de cliente, produto ou fornecedor.\n\n**Customização:** adaptar o sistema à empresa; em excesso dificulta as atualizações.\n\n**Nuvem (SaaS):** o fornecedor opera o sistema e a empresa o acessa pela internet.',
    casos:
      '**Caso 1: dois cadastros.** O mesmo produto com dois códigos faz o estoque parecer maior do que é.\n\n**Caso 2: implantação apressada.** Sem treinar a equipe, as pessoas voltam às planilhas.\n\n**Caso 3: customização demais.** Cada atualização do fornecedor quebra ajustes feitos por medida.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const e = { a: 5 };\ne.a -= 2;\nconsole.log(e.a);',
      ['3'],
      '5 menos 2 é 3.',
      [{ resposta: '5', feedback: 'O -= atualiza o valor.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é a principal vantagem do banco de dados único no ERP?',
      'Os setores enxergam a mesma informação, sem digitar de novo',
      [
        ['O sistema nunca precisa de backup', 'Backup continua necessário.'],
        ['Os usuários deixam de precisar de treinamento', 'O treinamento é essencial.'],
      ],
      'Pense em divergência entre setores.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const estoque = { x: 2 };\nconsole.log((estoque.y ?? 0) < 1);',
      ['true'],
      'Sem a chave y, o valor assumido é 0, que é menor que 1.',
      [{ resposta: 'false', feedback: '?? usa 0 quando o valor é indefinido.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é um cadastro mestre?',
      'O registro único de um cliente, produto ou fornecedor usado por todos os módulos',
      [
        ['Uma cópia do banco para cada setor', 'Cópias separadas geram divergência.'],
        ['O manual do ERP', 'É um conjunto de dados, não um documento.'],
      ],
      'Cada coisa cadastrada uma vez.',
    ),
  ],
  desafio: programaJs(
    'Escreva baixarEstoque(estoque, item, qtd): se houver quantidade suficiente, devolve um NOVO objeto com o estoque atualizado (sem alterar o original); se não houver, devolve null.',
    'function baixarEstoque(estoque, item, qtd) {\n  // seu código aqui\n}',
    'function baixarEstoque(estoque, item, qtd) {\n  if ((estoque[item] ?? 0) < qtd) return null;\n  return { ...estoque, [item]: estoque[item] - qtd };\n}',
    'baixarEstoque',
    [
      { argumentos: [{ a: 5, b: 2 }, 'a', 3], esperado: { a: 2, b: 2 } },
      { argumentos: [{ a: 1 }, 'a', 2], esperado: null },
      { argumentos: [{ a: 1 }, 'z', 1], esperado: null },
      { argumentos: [{ a: 4 }, 'a', 4], esperado: { a: 0 } },
    ],
    [
      'Compare (estoque[item] ?? 0) com a quantidade pedida.',
      'Para copiar o objeto, use { ...estoque }.',
      'Atualize só a chave do item: { ...estoque, [item]: novoValor }.',
    ],
    'A regra "só vende se houver estoque" é típica de um ERP: o módulo de vendas consulta os dados do estoque.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Módulo', 'Parte do ERP para uma área da empresa'],
        ['Cadastro mestre', 'Registro único de cliente ou produto'],
        ['Customização', 'Adaptação do sistema à empresa'],
        ['SaaS', 'Sistema operado pelo fornecedor na nuvem'],
      ],
      'Vocabulário básico de ERP.',
    ),
    completar(
      'Complete: o ERP evita retrabalho porque os módulos usam um banco de dados ___.',
      'banco = "___"',
      [
        {
          aceitas: ['unico', 'único', 'compartilhado'],
          feedback: 'Um só banco, compartilhado pelos módulos.',
        },
      ],
      'Banco único.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que um ERP reduz erros e retrabalho em comparação com cada setor ter seu próprio sistema.',
    modelo:
      'No ERP os módulos compartilham o mesmo banco de dados, então uma informação registrada uma vez vale para todos. Isso evita digitação repetida, cadastros duplicados e divergência entre setores, além de acelerar relatórios consolidados.',
    rubrica: [
      'Citou o banco de dados único',
      'Falou de retrabalho ou duplicidade',
      'Mencionou consistência entre setores',
    ],
  },
  resumo: [
    'ERP integra módulos sobre um banco único.',
    'Cadastro mestre evita duplicidade.',
    'Implantação exige mapear processos e treinar pessoas.',
    'Customização em excesso dificulta atualizações.',
  ],
  cards: [
    ['O que é ERP?', 'Sistema integrado que reúne os processos da empresa em módulos.'],
    ['Qual a vantagem do banco único?', 'Todos veem a mesma informação, sem digitar de novo.'],
    ['O que é cadastro mestre?', 'Registro único de um cliente, produto ou fornecedor.'],
    ['Maior risco do ERP?', 'A implantação mal planejada.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de Dados: chaves e relacionamentos entre as tabelas.',
      'Engenharia de Software: requisitos e testes de aceitação.',
      'Governança de TI: controle de acessos e mudanças.',
    ],
    profissional:
      'Consultores e analistas de ERP parametrizam módulos, migram dados e treinam usuários na implantação.',
  },
});
