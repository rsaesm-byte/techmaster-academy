import { describe, expect, it } from 'vitest';
import { aulas, disciplinas, glossario } from '@content/index';
import { consultar } from '@/engines/computacao/sql';
import { executarCasos } from '@/engines/sandbox/casos';
import { executarCasosPython } from '@/engines/python';
import { aula01 } from '@content/logica/m01/a01-o-que-e-algoritmo';
import { ConteudoInvalidoError, montarCatalogo } from '@/content/catalogo';

/** Clona e altera a aula 1 para simular erros de autoria. */
function aulaCom(alterar: (a: typeof aula01) => void) {
  const copia = structuredClone(aula01);
  alterar(copia);
  return copia;
}

function problemasDe(fn: () => unknown): string[] {
  try {
    fn();
  } catch (e) {
    if (e instanceof ConteudoInvalidoError) return e.problemas;
    throw e;
  }
  return [];
}

describe('conteúdo válido', () => {
  it('todo o conteúdo do repositório passa na validação (aulas e glossário)', () => {
    expect(problemasDe(() => montarCatalogo(disciplinas, aulas, glossario))).toEqual([]);
  });

  it('glossário apontando para aula inexistente é barrado', () => {
    const ruim = [{ id: 'x', termo: 'X', simples: 's', tecnico: 't', aulas: ['nao.existe'] }];
    expect(problemasDe(() => montarCatalogo(disciplinas, aulas, ruim))).toContainEqual(
      expect.stringContaining('aula "nao.existe" não existe'),
    );
  });
});

describe('a validação barra erros de autoria', () => {
  it('aula publicada sem exercício desafio', () => {
    const ruim = aulaCom((a) => {
      a.etapas = a.etapas.filter((e) => !(e.tipo === 'exercicio' && e.modo === 'desafio'));
      a.criterioDominio.questoes = ['rec.q1'];
    });
    expect(problemasDe(() => montarCatalogo(disciplinas, [ruim]))).toContainEqual(
      expect.stringContaining('aula publicada sem desafio aplicado'),
    );
  });

  it('rascunho pode estar incompleto', () => {
    const rascunho = aulaCom((a) => {
      a.status = 'rascunho';
      a.etapas = a.etapas.filter((e) => e.tipo !== 'flashcards');
    });
    expect(problemasDe(() => montarCatalogo(disciplinas, [rascunho, ...aulas.slice(1)]))).toEqual(
      [],
    );
  });

  it('alternativa errada sem feedback', () => {
    const ruim = aulaCom((a) => {
      const diag = a.etapas[0];
      if (diag?.tipo === 'diagnostico' && diag.questoes[0]?.tipo === 'multipla-escolha') {
        delete diag.questoes[0].alternativas[1]!.feedback;
      }
    });
    expect(problemasDe(() => montarCatalogo(disciplinas, [ruim]))).toContainEqual(
      expect.stringContaining('alternativa errada precisa de feedback'),
    );
  });

  it('critério de domínio apontando para questão inexistente', () => {
    const ruim = aulaCom((a) => {
      a.criterioDominio.questoes.push('nao-existe');
    });
    expect(problemasDe(() => montarCatalogo(disciplinas, [ruim]))).toContainEqual(
      expect.stringContaining('"nao-existe" não é uma questão'),
    );
  });

  it('módulo apontando para aula que não existe', () => {
    expect(problemasDe(() => montarCatalogo(disciplinas, []))).toContainEqual(
      expect.stringContaining('aula "logica.m01.a01" não existe'),
    );
  });

  it('resposta aberta não pode medir domínio', () => {
    const ruim = aulaCom((a) => {
      a.criterioDominio.questoes.push('rec.explique');
    });
    expect(
      problemasDe(() => montarCatalogo(disciplinas, [ruim, ...aulas.slice(1)])),
    ).toContainEqual(expect.stringContaining('é resposta aberta'));
  });

  it('ids de etapa repetidos', () => {
    const ruim = aulaCom((a) => {
      a.etapas[1]!.id = 'diag';
    });
    expect(problemasDe(() => montarCatalogo(disciplinas, [ruim]))).toContainEqual(
      expect.stringContaining('id repetido: "diag"'),
    );
  });
});

describe('soluções de referência', () => {
  it('toda questão de programa tem uma solução que passa em todos os testes', async () => {
    const { corrigirPortugol, corrigirSql, resultadoJsParaCorrecao } =
      await import('@/engines/grading/corrigir');
    const catalogo = montarCatalogo(disciplinas, aulas);
    const falhas: string[] = [];
    for (const aula of catalogo.aulas.values()) {
      for (const etapa of aula.etapas) {
        if (!('questoes' in etapa)) continue;
        for (const q of etapa.questoes) {
          if (q.tipo === 'programa-portugol') {
            const r = corrigirPortugol(q, q.solucao);
            if (!r.correta) falhas.push(`${aula.id} ${q.id}: ${r.feedback}`);
          }
          if (q.tipo === 'consulta-sql') {
            const r = corrigirSql(q, q.solucao);
            if (!r.correta) falhas.push(`${aula.id} ${q.id}: ${r.feedback}`);
          }
          if (q.tipo === 'programa-js') {
            const r = resultadoJsParaCorrecao(
              (q.linguagem === 'python' ? executarCasosPython : executarCasos)(
                q.solucao,
                q.funcao,
                q.casos,
              ),
              '',
            );
            if (!r.correta) falhas.push(`${aula.id} ${q.id}: ${r.feedback}`);
          }
        }
      }
    }
    expect(falhas).toEqual([]);
  });
});

describe('demonstrações', () => {
  it('todo programa do Visualizador nas aulas executa sem erro', async () => {
    const { executar } = await import('@/engines/portugol/interpretador');
    const catalogo = montarCatalogo(disciplinas, aulas);
    const falhas: string[] = [];
    for (const aula of catalogo.aulas.values()) {
      for (const etapa of aula.etapas) {
        if (etapa.tipo !== 'demo' || etapa.simulacao.tipo !== 'visualizador') continue;
        const r = executar(etapa.simulacao.codigo, etapa.simulacao.entradas ?? []);
        if (r.erro) falhas.push(`${aula.id} ${etapa.id}: ${r.erro.mensagem}`);
      }
    }
    expect(falhas).toEqual([]);
  });

  it('todo código JavaScript das demonstrações executa sem erro', () => {
    const catalogo = montarCatalogo(disciplinas, aulas);
    const falhas: string[] = [];
    for (const aula of catalogo.aulas.values()) {
      for (const etapa of aula.etapas) {
        if (etapa.tipo !== 'demo' || etapa.simulacao.tipo !== 'js') continue;
        const r = executarCasos(`function __p() {\n${etapa.simulacao.codigo}\n}`, '__p', [
          { argumentos: [], esperado: undefined },
        ]);
        const erro = r.erroGeral ?? r.casos[0]?.erro;
        if (erro) falhas.push(`${aula.id} ${etapa.id}: ${erro}`);
      }
    }
    expect(falhas).toEqual([]);
  });
  it('toda consulta SQL das demonstrações executa sem erro', () => {
    const catalogo = montarCatalogo(disciplinas, aulas);
    const falhas: string[] = [];
    for (const aula of catalogo.aulas.values()) {
      for (const etapa of aula.etapas) {
        if (etapa.tipo !== 'demo' || etapa.simulacao.tipo !== 'sql') continue;
        const r = consultar(etapa.simulacao.consulta);
        if (!r.ok) falhas.push(`${aula.id} ${etapa.id}: ${r.erro}`);
      }
    }
    expect(falhas).toEqual([]);
  });

  it('as respostas das questões de SQL batem com o resultado do motor', () => {
    const catalogo = montarCatalogo(disciplinas, aulas);
    const falhas: string[] = [];
    let verificadas = 0;
    for (const aula of catalogo.aulas.values()) {
      if (!aula.id.startsWith('sql.')) continue;
      for (const etapa of aula.etapas) {
        if (etapa.tipo !== 'exercicio') continue;
        for (const q of etapa.questoes) {
          if (q.tipo !== 'prever-saida' || !/^\s*SELECT/i.test(q.codigo.fonte)) continue;
          verificadas++;
          const r = consultar(q.codigo.fonte);
          if (!r.ok) {
            falhas.push(`${aula.id}: ${r.erro}`);
            continue;
          }
          const esperado = /linhas/i.test(q.enunciado)
            ? String(r.linhas.length)
            : /colunas/i.test(q.enunciado)
              ? String(r.colunas.length)
              : String(r.linhas[0]?.[0]);
          if (!q.respostasAceitas.includes(esperado))
            falhas.push(
              `${aula.id}: "${q.enunciado}" esperado ${esperado}, aceitas ${q.respostasAceitas.join('|')}`,
            );
        }
      }
    }
    expect(verificadas).toBeGreaterThan(10);
    expect(falhas).toEqual([]);
  });
});
