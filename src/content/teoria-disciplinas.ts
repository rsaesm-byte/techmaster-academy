/**
 * Disciplinas cuja teoria completa já está escrita: TODAS as aulas delas têm página de teoria
 * (o teste confere). Ao terminar uma disciplina nova, acrescente o id aqui.
 * Fica em um pedaço à parte (teoria-*), fora do app, e é carregado só quando a teoria é consultada.
 */
export const DISCIPLINAS_COM_TEORIA: ReadonlySet<string> = new Set([
  'fundamentos',
  'logica',
  'matematica',
  'python',
  'javascript',
  'sql',
  'sio',
  'web',
  'vue',
  'ux',
  'estruturas',
  'bancos',
  'sql-server',
  'poo',
  'so',
  'redes',
  'engsoft',
  'github',
  'java',
  'csharp',
  'aspnet-legado',
  'nodejs',
  'flutter',
  'suporte',
  'projetos',
  'governanca',
  'analise-dados',
  'python-dados',
  'fastapi-api',
  'cpp',
  'infra',
  'claude',
  'servcorp',
  'redescorp',
  'ciberseguranca',
  'ia',
  'ml-python',
  'llm-rag',
  'engenharia-dados',
  'testes',
  'apis-micro',
  'requisitos',
  'devops',
  'sociedade',
]);

export const temTeoria = (aulaId: string): boolean =>
  DISCIPLINAS_COM_TEORIA.has(aulaId.split('.')[0] ?? '');
