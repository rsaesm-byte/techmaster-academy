import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh07 = montar({
  id: 'github.m02.a03',
  titulo: 'Releases e versionamento semântico',
  objetivo:
    'Publicar versões com tags e releases e escolher o próximo número pelo versionamento semântico (major.minor.patch).',
  pre: ['github.m02.a02'],
  min: 40,
  diag: mc(
    'No versionamento semântico, quando se aumenta o número major?',
    'Quando há mudança incompatível com a versão anterior',
    [
      ['A cada correção', 'Correções aumentam o patch.'],
      ['A cada commit', 'Não é por commit.'],
    ],
    'Quebra de compatibilidade.',
  ),
  simples: {
    titulo: 'Números que contam uma história',
    texto:
      'O **versionamento semântico** usa três números: `MAJOR.MINOR.PATCH`. **Patch** (1.4.2 → 1.4.3): correção compatível. **Minor** (1.4.2 → 1.5.0): funcionalidade nova compatível. **Major** (1.4.2 → 2.0.0): mudança que quebra a compatibilidade. Quando sobe um número, os da direita voltam a zero.\n\nNo GitHub, uma **tag** marca um commit e uma **release** publica essa versão com notas e arquivos.',
    essencial: 'Patch corrige, minor acrescenta, major quebra. Os da direita zeram.',
    guiado:
      'Para escolher a versão:\n1. Quebrou algo que existia? Major.\n2. Só acrescentou? Minor.\n3. Só corrigiu? Patch.\n4. Crie a tag e a release.',
    tecnico:
      'A especificação SemVer 2.0.0 aceita pré-lançamentos (`2.0.0-beta.1`) e metadados de build (`+001`). Versões `0.x` indicam API instável. O CHANGELOG (keep a changelog) registra mudanças por versão; commits convencionais (`feat:`, `fix:`, `feat!:`) permitem gerar versões e notas automaticamente. Releases podem ser publicadas por workflow ao empurrar uma tag.',
  },
  analogia: {
    titulo: 'Edições de um livro',
    texto:
      'Corrigir erros de impressão é uma reimpressão (patch); acrescentar um capítulo é uma edição nova (minor); reescrever o livro de modo que referências antigas não valem é outra obra (major).',
    limites: 'Quem cita a edição antiga precisa saber se ainda vale.',
  },
  demo: {
    titulo: 'Próxima versão',
    instrucoes: 'Execute e troque a mudança.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function prox(v, tipo) {\n  let [a, b, c] = v.split(".").map(Number);\n  if (tipo === "major") return `${a + 1}.0.0`;\n  if (tipo === "minor") return `${a}.${b + 1}.0`;\n  return `${a}.${b}.${c + 1}`;\n}\nconsole.log(prox("1.4.2", "minor"));',
    },
  },
  tecnica: {
    titulo: 'Notas de versão',
    texto:
      'Escreva o que mudou em linguagem de usuário, destacando mudanças que quebram. É o que as pessoas leem antes de atualizar.',
  },
  diagrama: {
    titulo: 'Da mudança à versão',
    nos: [
      { forma: 'inicio', texto: 'Mudanças desde a última versão' },
      { forma: 'passo', texto: 'Classificar: correção, novidade ou quebra' },
      { forma: 'passo', texto: 'Calcular o novo número' },
      { forma: 'fim', texto: 'Criar tag e release com notas' },
    ],
    descricao: 'O número comunica o risco de atualizar.',
  },
  exemplo: {
    titulo: 'Criar tag e release',
    codigo: {
      linguagem: 'python',
      fonte:
        'git tag -a v1.5.0 -m "Adiciona exportação CSV"\ngit push origin v1.5.0\ngh release create v1.5.0 --notes "Exportação em CSV"',
    },
    comentarios: [
      { linha: 1, texto: 'A tag marca o commit da versão.' },
      { linha: 2, texto: 'Envia a tag ao GitHub.' },
      { linha: 3, texto: 'Publica a release com as notas.' },
    ],
  },
  extra: {
    contexto:
      'Quem usa sua biblioteca decide atualizar pelo número da versão; números honestos evitam sustos.',
    fundamentos:
      '**Tag:** marca um commit.\n\n**Release:** versão publicada com notas.\n\n**SemVer:** MAJOR.MINOR.PATCH.\n\n**Pré-lançamento:** versão de teste (-beta).\n\n**CHANGELOG:** histórico por versão.',
    casos:
      '**Caso 1: quebra num minor.** Quebra a confiança.\n\n**Caso 2: sem notas.** Ninguém sabe o que mudou.\n\n**Caso 3: tag movida.** Versões não reproduzíveis.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'a, b, c = "1.4.2".split(".")\nprint(int(b) + 1)',
      ['5'],
      'Minor sobe de 4 para 5.',
      [{ resposta: '3', feedback: '4 + 1 = 5.' }],
      [],
      'python',
    ),
    mc(
      'Uma correção compatível de bug sobe qual número?',
      'Patch',
      [
        ['Major', 'Major é para quebras.'],
        ['Minor', 'Minor é para novidades.'],
      ],
      'Terceiro número.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'print("2.0.0".split(".")[0])',
      ['2'],
      'O primeiro é o major.',
      [{ resposta: '0', feedback: 'O major é o primeiro número.' }],
      [],
      'python',
    ),
    mc(
      'O que acontece com minor e patch ao subir o major?',
      'Voltam a zero',
      [
        ['Continuam iguais', 'Zeram.'],
        ['Dobram', 'Não dobram.'],
      ],
      '1.4.2 vira 2.0.0.',
    ),
  ],
  desafio: programaPy(
    'Escreva proxima_versao(versao, mudanca): versao é um texto "MAJOR.MINOR.PATCH" e mudanca é "major", "minor" ou "patch". Devolva a nova versão como texto, zerando os números à direita do que subiu.',
    'def proxima_versao(versao, mudanca):\n    # seu código aqui\n    pass\n',
    'def proxima_versao(versao, mudanca):\n    partes = versao.split(".")\n    a = int(partes[0])\n    b = int(partes[1])\n    c = int(partes[2])\n    if mudanca == "major":\n        return f"{a + 1}.0.0"\n    if mudanca == "minor":\n        return f"{a}.{b + 1}.0"\n    return f"{a}.{b}.{c + 1}"\n',
    'proxima_versao',
    [
      { argumentos: ['1.4.2', 'patch'], esperado: '1.4.3' },
      { argumentos: ['1.4.2', 'minor'], esperado: '1.5.0' },
      { argumentos: ['1.4.2', 'major'], esperado: '2.0.0' },
      { argumentos: ['0.9.9', 'patch'], esperado: '0.9.10' },
      { argumentos: ['2.0.0', 'minor'], esperado: '2.1.0' },
      { argumentos: ['9.9.9', 'major'], esperado: '10.0.0' },
    ],
    [
      'Converta as três partes para int com split(".").',
      'Em major e minor, zere o que fica à direita.',
      'Use f-strings para montar o texto.',
    ],
    'É a regra do SemVer aplicada: quem sobe um número zera os da direita, e o número diz o risco de atualizar.',
  ),
  rec: [
    associar(
      'Associe a mudança ao número que sobe.',
      [
        ['Correção compatível', 'Patch'],
        ['Funcionalidade nova compatível', 'Minor'],
        ['Quebra de compatibilidade', 'Major'],
        ['Versão de teste', 'Pré-lançamento (-beta)'],
      ],
      'SemVer.',
    ),
    completar(
      'Complete: criar a tag da versão 1.5.0.',
      'git tag ___ 1.5.0',
      [{ aceitas: ['v', 'v1.5.0'], feedback: 'Convencionalmente, v antes do número.' }],
      'Prefixo da tag.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique o que significa cada número de uma versão MAJOR.MINOR.PATCH.',
    modelo:
      'MAJOR sobe com mudanças que quebram a compatibilidade, MINOR com funcionalidades novas compatíveis e PATCH com correções compatíveis. Ao subir um número, os da direita voltam a zero. Assim quem usa o software sabe o risco de atualizar.',
    rubrica: [
      'Definiu major, minor e patch',
      'Citou o zeramento à direita',
      'Citou o objetivo de comunicar risco',
    ],
  },
  resumo: [
    'MAJOR.MINOR.PATCH.',
    'Patch corrige, minor acrescenta, major quebra.',
    'Tags marcam, releases publicam.',
    'Escreva notas de versão.',
  ],
  cards: [
    ['O que é uma tag?', 'Marca de um commit.'],
    ['O que é release?', 'Versão publicada com notas.'],
    ['1.4.2 com novidade?', '1.5.0.'],
    ['O que é pré-lançamento?', 'Versão de teste, como -beta.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: gestão de configuração.',
      'Projetos: entregas e marcos.',
      'JavaScript: npm e dependências.',
    ],
    profissional: 'Versionar com semântica evita quebrar quem depende do seu código.',
  },
});
