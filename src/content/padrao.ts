/**
 * "Padrão TechMaster 2.0": o que cada disciplina já tem do nível novo de qualidade.
 * Tudo é CALCULADO a partir do catálogo, exceto os laboratórios, que são ligados à mão
 * (um laboratório não declara a que disciplina pertence).
 */
import type { Catalogo } from './catalogo';

/** Laboratórios interativos de cada disciplina (rotas existentes em App.tsx). */
export const LABS_POR_DISCIPLINA: Record<string, { rota: string; nome: string }[]> = {
  fundamentos: [
    { rota: '/lab/binario', nome: 'Binário' },
    { rota: '/lab/portas', nome: 'Portas lógicas' },
    { rota: '/lab/cpu', nome: 'CPU e memória' },
    { rota: '/lab/terminal', nome: 'Terminal' },
    { rota: '/lab/sistemas', nome: 'Sistemas' },
    { rota: '/lab/dados', nome: 'Unidades de dados' },
  ],
  logica: [
    { rota: '/lab/laco', nome: 'Laços' },
    { rota: '/lab/robo', nome: 'Robô' },
    { rota: '/lab/algoritmos', nome: 'Algoritmos de busca e ordenação' },
    { rota: '/lab/ordenacao', nome: 'Ordenação' },
  ],
  java: [
    { rota: '/lab/memoria', nome: 'Variáveis e memória (3D)' },
    { rota: '/lab/condicionais', nome: 'Condicionais (3D)' },
    { rota: '/lab/repeticoes', nome: 'Repetições (3D)' },
    { rota: '/lab/heranca', nome: 'Herança e polimorfismo (3D)' },
    { rota: '/lab/gc', nome: 'Heap e GC (3D)' },
    { rota: '/lab/excecoes', nome: 'Exceções' },
    { rota: '/lab/metodos', nome: 'Métodos' },
    { rota: '/lab/recursao', nome: 'Recursão' },
    { rota: '/lab/arrays', nome: 'Arrays' },
    { rota: '/lab/objetos', nome: 'Objetos' },
  ],
  poo: [
    { rota: '/lab/heranca', nome: 'Herança e polimorfismo (3D)' },
    { rota: '/lab/interfaces', nome: 'Interfaces' },
    { rota: '/lab/objetos', nome: 'Objetos' },
  ],
  cpp: [
    { rota: '/lab/ponteiros', nome: 'Ponteiros' },
    { rota: '/lab/heap-cpp', nome: 'Heap em C++' },
    { rota: '/lab/raii', nome: 'RAII' },
  ],
  ctfl: [{ rota: '/simulado/ctfl', nome: 'Simulado CTFL 4.0' }],
  javascript: [{ rota: '/lab/event-loop', nome: 'Event loop' }],
  web: [
    { rota: '/lab/contraste', nome: 'Contraste de cores (WCAG)' },
    { rota: '/lab/web', nome: 'HTML e CSS ao vivo' },
    { rota: '/lab/box-model', nome: 'Box model' },
    { rota: '/lab/flexbox', nome: 'Flexbox' },
    { rota: '/lab/grid', nome: 'Grid' },
    { rota: '/lab/http', nome: 'HTTP' },
  ],
  redes: [
    { rota: '/lab/sub-redes', nome: 'Sub-redes' },
    { rota: '/lab/dns-https', nome: 'DNS e HTTPS (com incidente)' },
    { rota: '/lab/http', nome: 'HTTP' },
  ],
  redescorp: [{ rota: '/lab/sub-redes', nome: 'Sub-redes' }],
  servcorp: [{ rota: '/lab/active-directory', nome: 'Active Directory' }],
  suporte: [{ rota: '/lab/active-directory', nome: 'Active Directory' }],
  so: [{ rota: '/lab/sistemas', nome: 'Sistemas: escalonador e permissões' }],
  infra: [{ rota: '/lab/dados', nome: 'Armazenamento: RAID, cache e backup' }],
  sql: [{ rota: '/lab/app-banco', nome: 'Da tela ao banco (SQL)' }],
  governanca: [{ rota: '/lab/riscos', nome: 'Matriz de riscos' }],
  csharp: [{ rota: '/lab/divisao', nome: 'Divisão e resto' }],
  sio: [{ rota: '/lab/integracao', nome: 'ERP integrado contra planilhas' }],
  carreira: [{ rota: '/lab/equilibrio', nome: 'Ponto de equilíbrio' }],
  projetos: [{ rota: '/lab/caminho', nome: 'Caminho crítico' }],
  integrador: [{ rota: '/lab/marcos', nome: 'Progresso ponderado' }],
  python: [{ rota: '/lab/fatias', nome: 'Fatiamento de listas' }],
  'analise-dados': [{ rota: '/lab/outliers', nome: 'Média, mediana e outliers' }],
  github: [
    { rota: '/lab/git', nome: 'Git' },
    { rota: '/lab/conflito', nome: 'Conflito de merge' },
  ],
  'fastapi-api': [{ rota: '/lab/http', nome: 'HTTP' }],
  claude: [{ rota: '/lab/http', nome: 'Requisição HTTP' }],
  flutter: [
    { rota: '/lab/http', nome: 'Requisição HTTP' },
    { rota: '/lab/app-banco', nome: 'Da tela ao banco (SQL)' },
  ],
  nodejs: [
    { rota: '/lab/http', nome: 'Requisição HTTP' },
    { rota: '/lab/app-banco', nome: 'Da tela ao banco (SQL)' },
  ],
  'aspnet-legado': [
    { rota: '/lab/http', nome: 'Requisição HTTP' },
    { rota: '/lab/app-banco', nome: 'Da tela ao banco (SQL)' },
  ],
  'sql-server': [
    { rota: '/lab/app-banco', nome: 'Da tela ao banco (SQL)' },
    { rota: '/lab/dados', nome: 'Armazenamento: RAID, cache e backup' },
  ],
  vue: [
    { rota: '/lab/event-loop', nome: 'Event loop' },
    { rota: '/lab/http', nome: 'Requisição HTTP' },
  ],
  'engenharia-dados': [
    { rota: '/lab/pipeline', nome: 'Carga de dados e upsert' },
    { rota: '/lab/chunking', nome: 'Dividir o texto (chunking)' },
    { rota: '/lab/outliers', nome: 'Média, mediana e outliers' },
  ],
  'llm-rag': [
    { rota: '/lab/chunking', nome: 'Dividir o texto (chunking)' },
    { rota: '/lab/rag', nome: 'Recuperar trechos (RAG)' },
    { rota: '/lab/cosseno', nome: 'Vetores e cosseno' },
    { rota: '/lab/temperatura', nome: 'Temperatura e top-k' },
  ],
  'ml-python': [
    { rota: '/lab/regressao', nome: 'Treinar uma reta' },
    { rota: '/lab/outliers', nome: 'Média, mediana e outliers' },
  ],
  'python-dados': [
    { rota: '/lab/fatias', nome: 'Fatiamento de listas' },
    { rota: '/lab/outliers', nome: 'Média, mediana e outliers' },
  ],
  matematica: [
    { rota: '/lab/cosseno', nome: 'Vetores e cosseno' },
    { rota: '/lab/temperatura', nome: 'Temperatura e top-k (probabilidade)' },
  ],
  ia: [{ rota: '/lab/temperatura', nome: 'Temperatura e top-k' }],
  prompt: [{ rota: '/lab/temperatura', nome: 'Temperatura e top-k' }],
  ux: [{ rota: '/lab/contraste', nome: 'Contraste de cores (WCAG)' }],
  ciberseguranca: [
    { rota: '/lab/hash-senhas', nome: 'Hash de senhas' },
    { rota: '/lab/phishing', nome: 'Phishing' },
    { rota: '/lab/injecao-sql', nome: 'Injeção de SQL' },
  ],
  bancos: [{ rota: '/lab/app-banco', nome: 'Da tela ao banco (SQL)' }],
  engsoft: [{ rota: '/lab/git', nome: 'Git' }],
  estruturas: [
    { rota: '/lab/pilhas-filas', nome: 'Pilhas e filas' },
    { rota: '/lab/busca-linear', nome: 'Busca linear' },
    { rota: '/lab/ordenacao', nome: 'Ordenação' },
  ],
};

export interface CriterioPadrao {
  id: 'aulas' | 'desafio' | 'aprofundamento' | 'glossario' | 'laboratorio';
  titulo: string;
  /** Texto curto com o número real, ex.: "10 de 10 aulas". */
  valor: string;
  ok: boolean;
}

export interface PadraoDisciplina {
  disciplinaId: string;
  titulo: string;
  aulas: number;
  criterios: CriterioPadrao[];
  atendidos: number;
  /** Selo máximo: todos os critérios atendidos. */
  completo: boolean;
}

const AUTOCORRIGIDAS = new Set(['programa-js', 'programa-portugol', 'consulta-sql']);

/** Quantos critérios a disciplina atende, calculado do conteúdo real. */
export function avaliarPadrao(catalogo: Catalogo): PadraoDisciplina[] {
  return catalogo.disciplinas.map((d) => {
    const ids = d.modulos.flatMap((m) => m.aulas);
    const aulas = ids.map((id) => catalogo.aulas.get(id)).filter((a) => a !== undefined);
    const comDesafioAuto = aulas.filter((a) =>
      a.etapas.some(
        (e) =>
          e.tipo === 'exercicio' &&
          e.modo === 'desafio' &&
          e.questoes.some((q) => AUTOCORRIGIDAS.has(q.tipo)),
      ),
    ).length;
    const comAprofundamento = aulas.filter((a) =>
      a.etapas.some((e) => 'maisInfo' in e && e.maisInfo !== undefined),
    ).length;
    const idsSet = new Set(ids);
    const termos = catalogo.glossario.filter((t) => t.aulas.some((a) => idsSet.has(a))).length;
    const labs = LABS_POR_DISCIPLINA[d.id]?.length ?? 0;
    const n = aulas.length;
    const metade = Math.ceil(n * 0.5);

    const criterios: CriterioPadrao[] = [
      {
        id: 'aulas',
        titulo: 'Aulas completas de 14 etapas',
        valor: `${n} ${n === 1 ? 'aula' : 'aulas'}`,
        ok: n >= 5,
      },
      {
        id: 'desafio',
        titulo: 'Desafio corrigido por execução',
        valor: `${comDesafioAuto} de ${n} aulas`,
        ok: n > 0 && comDesafioAuto >= metade,
      },
      {
        id: 'aprofundamento',
        titulo: 'Aprofundamento ("Ainda não entendi")',
        valor: `${comAprofundamento} de ${n} aulas`,
        ok: n > 0 && comAprofundamento >= metade,
      },
      {
        id: 'glossario',
        titulo: 'Termos no glossário',
        valor: `${termos} ${termos === 1 ? 'termo' : 'termos'}`,
        ok: termos >= n,
      },
      {
        id: 'laboratorio',
        titulo: 'Laboratório interativo passo a passo',
        valor: `${labs} ${labs === 1 ? 'laboratório' : 'laboratórios'}`,
        ok: labs >= 1,
      },
    ];
    const atendidos = criterios.filter((c) => c.ok).length;
    return {
      disciplinaId: d.id,
      titulo: d.titulo,
      aulas: n,
      criterios,
      atendidos,
      completo: atendidos === criterios.length,
    };
  });
}
