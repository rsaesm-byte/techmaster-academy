import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const sd5 = montar({
  id: 'sociedade.m01.a05',
  titulo: 'Acessibilidade, diversidade e o futuro do trabalho',
  objetivo:
    'Reconhecer os princípios de acessibilidade, o valor da diversidade e como a automação muda o trabalho em TI.',
  pre: ['sociedade.m01.a04'],
  min: 30,
  simples: {
    titulo: 'Tecnologia que serve a todos',
    texto:
      '**Acessibilidade digital** é projetar para que **todas as pessoas**, inclusive as com deficiência, consigam perceber, entender e usar o sistema. Os quatro princípios das diretrizes **WCAG** são: **perceptível**, **operável**, **compreensível** e **robusto**.\n\nExemplos: **texto alternativo** em imagens, **contraste** suficiente, navegação por **teclado**, **legendas** em vídeos e linguagem simples.\n\nA **diversidade** nas equipes (gênero, raça, idade, deficiência, origem) traz **perspectivas** diferentes e ajuda a evitar produtos que só funcionam para um tipo de pessoa.\n\nJá o **futuro do trabalho** envolve **automação** e **IA**: algumas tarefas mudam ou desaparecem, e novas surgem, exigindo **aprendizado contínuo**.',
    essencial:
      'Acessibilidade: perceptível, operável, compreensível, robusto. Diversidade melhora produtos. O trabalho exige aprender sempre.',
    guiado:
      'Checklist rápido: 1) imagens têm texto alternativo? 2) dá para usar só com teclado? 3) o contraste é suficiente? 4) o texto é claro?',
    tecnico:
      'No Brasil, a **Lei Brasileira de Inclusão** (Lei 13.146/2015) trata dos direitos das pessoas com deficiência, e o governo federal tem o modelo **eMAG** para sites públicos. Tecnologias assistivas incluem **leitores de tela**, ampliadores e comandos por voz. Bom código semântico (títulos, listas, botões verdadeiros) já resolve boa parte da acessibilidade. Sobre o trabalho, a **automação** tende a substituir tarefas repetitivas e aumentar a demanda por habilidades como **análise**, **comunicação**, **ética** e **colaboração**. **Requalificação** (reskilling) e **atualização** (upskilling) ajudam a acompanhar as mudanças. Trabalho **remoto** e **híbrido** também pedem atenção à saúde mental e ao direito à desconexão.',
  },
  analogia: {
    titulo: 'A rampa e a escada',
    texto:
      'Uma rampa ajuda cadeirantes, mas também pais com carrinho de bebê e pessoas com malas. Recursos de acessibilidade ajudam muito além do público inicial: legendas servem a quem está em ambiente barulhento, e bom contraste ajuda quem está ao sol.',
    limites: 'Acessibilidade não é um extra: deve ser pensada desde o início do projeto.',
  },
  demo: {
    titulo: 'Conferindo um checklist de acessibilidade',
    instrucoes: 'Execute e mude os itens atendidos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const itens = [\n  { nome: "Texto alternativo em imagens", ok: true },\n  { nome: "Uso com teclado", ok: true },\n  { nome: "Contraste suficiente", ok: false },\n  { nome: "Legendas em videos", ok: false },\n];\nconst atendidos = itens.filter((i) => i.ok).length;\nconsole.log(atendidos + " de " + itens.length + " itens atendidos");\nconst faltam = itens.filter((i) => !i.ok).map((i) => i.nome);\nconsole.log("Faltam: " + faltam.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Testes simples de acessibilidade',
    texto:
      '1. Navegue **só com o teclado**.\n2. Aumente o **zoom** da página em 200%.\n3. Verifique o **contraste** do texto.\n4. Use um **leitor de tela** em uma página.\n5. Peça a **pessoas reais** que testem.',
  },
  diagrama: {
    titulo: 'Melhoria de acessibilidade',
    nos: [
      { forma: 'inicio', texto: 'Avaliar a página com um checklist' },
      { forma: 'decisao', texto: 'Há itens não atendidos?' },
      { forma: 'passo', texto: 'Sim: corrigir por prioridade e testar de novo' },
      { forma: 'fim', texto: 'Não: manter verificações a cada mudança' },
    ],
    descricao: 'Acessibilidade é verificada a cada versão.',
  },
  exemplo: {
    titulo: 'Relatório de acessibilidade (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Página: formulário de inscrição (FICTÍCIO)\nTeclado: ok\nTexto alternativo: falta em 2 imagens\nContraste: botão cinza claro abaixo do mínimo\nLeitor de tela: campos sem rótulo\nPrioridade: rótulos dos campos, depois contraste, depois imagens',
    },
    comentarios: [
      { linha: 3, texto: 'Problema simples de corrigir.' },
      { linha: 4, texto: 'Contraste afeta muita gente.' },
      { linha: 5, texto: 'Sem rótulo o leitor de tela não descreve o campo.' },
    ],
  },
  explique: {
    enunciado:
      'Explique por que diversidade nas equipes e acessibilidade nos produtos se relacionam.',
    modelo:
      'Equipes diversas trazem experiências diferentes e percebem barreiras que um grupo homogêneo não vê. Isso leva a produtos mais acessíveis e que funcionam para mais pessoas, reduzindo exclusões.',
    rubrica: ['Citou perspectivas diferentes', 'Ligou a produtos acessíveis', 'Exemplificou'],
  },
  resumo: [
    'Acessibilidade segue perceptível, operável, compreensível e robusto.',
    'Diversidade melhora os produtos.',
    'Automação muda tarefas e exige aprendizado contínuo.',
    'Reskilling e upskilling mantêm o profissional atualizado.',
  ],
  cards: [
    ['WCAG?', 'Diretrizes internacionais de acessibilidade web.'],
    ['Leitor de tela?', 'Programa que lê a tela em voz.'],
    ['Upskilling?', 'Aprimorar habilidades atuais.'],
    ['Direito à desconexão?', 'Descansar fora do horário de trabalho.'],
  ],
  conexoes: {
    disciplinas: [
      'Desenvolvimento Web: HTML semântico.',
      'UX: design centrado em pessoas.',
      'Carreira: aprendizado contínuo.',
    ],
    profissional:
      'Acessibilidade é requisito em muitos sites públicos e, cada vez mais, em contratos de empresas privadas.',
  },
  diag: mc(
    'O que é acessibilidade digital?',
    'Permitir que pessoas com diferentes capacidades usem os sistemas',
    [
      ['Deixar o sistema disponível só em horário comercial', 'Não é o significado.'],
      ['Tornar o sistema mais barato', 'Não é o significado.'],
    ],
    'Inclui visão, audição, movimento e cognição.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const i = [true, false, true, true];\nconsole.log(i.filter((x) => x).length + "/" + i.length);',
      ['3/4'],
      'Três dos quatro itens são verdadeiros.',
      [{ resposta: '4/4', feedback: 'Um item é false.' }],
      [],
      'javascript',
    ),
    mc(
      'Para que serve o texto alternativo em uma imagem?',
      'Descrever a imagem para quem usa leitor de tela',
      [
        ['Aumentar o tamanho da imagem', 'Não é a função.'],
        ['Proteger a imagem contra cópia', 'Não é a função.'],
      ],
      'Descreve o conteúdo em texto.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual destes é um dos princípios do WCAG?',
      'Perceptível',
      [
        ['Lucrativo', 'Não é um princípio.'],
        ['Exclusivo', 'Não é um princípio.'],
      ],
      'Perceptível, operável, compreensível e robusto.',
      0,
    ),
    mc(
      'O que significa reskilling?',
      'Aprender novas habilidades para mudar de função ou se adaptar',
      [
        ['Reduzir o salário de uma equipe', 'Não é o significado.'],
        ['Repetir o mesmo treinamento todo ano', 'Não é o significado.'],
      ],
      'Requalificação profissional.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva nivelAcessibilidade(atendidos, total). Devolva "alto" se o percentual de itens atendidos for 80 ou mais, "medio" se for 50 ou mais, e "baixo" nos demais casos. Se total for 0, devolva "baixo".',
    'function nivelAcessibilidade(atendidos, total) {\n  // seu código aqui\n}',
    'function nivelAcessibilidade(atendidos, total) {\n  if (total === 0) return "baixo";\n  const pct = (atendidos / total) * 100;\n  if (pct >= 80) return "alto";\n  if (pct >= 50) return "medio";\n  return "baixo";\n}',
    'nivelAcessibilidade',
    [
      { argumentos: [9, 10], esperado: 'alto' },
      { argumentos: [5, 10], esperado: 'medio' },
      { argumentos: [1, 10], esperado: 'baixo' },
      { argumentos: [0, 0], esperado: 'baixo' },
      { argumentos: [8, 10], esperado: 'alto' },
    ],
    ['Trate total igual a zero primeiro.', 'Calcule o percentual e compare em ordem decrescente.'],
    'Classificar por faixas transforma um checklist em uma decisão.',
  ),
  rec: [
    associar(
      'Associe o princípio do WCAG ao significado.',
      [
        ['Perceptível', 'A informação pode ser percebida por sentidos diferentes'],
        ['Operável', 'Dá para usar com teclado e outros meios'],
        ['Compreensível', 'Texto e comportamento claros'],
        ['Robusto', 'Funciona com tecnologias assistivas'],
      ],
      'Os quatro princípios juntos.',
    ),
    ordenar(
      'Ordene a melhoria de acessibilidade.',
      [
        'Avaliar com um checklist',
        'Priorizar os problemas',
        'Corrigir e testar com pessoas',
        'Repetir a verificação a cada versão',
      ],
      'Acessibilidade é contínua.',
    ),
  ],
});
