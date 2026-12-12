import { describe, expect, it } from 'vitest';
import { descreverEvento, estadoEm, passosDaSimulacao } from './engine';
import { validarSimulacao } from './schema';

const base = {
  id: 'teste',
  versao: 1,
  titulo: 'Teste',
  objetivos: ['a'],
  simplificacoes: ['b'],
  entidades: [
    { id: 'a', nome: 'A', tipo: 'navegador', x: 10, y: 10, estado: { cache: 'vazio' } },
    { id: 'b', nome: 'B', tipo: 'servidor', x: 100, y: 10 },
  ],
  conexoes: [{ id: 'a-b', de: 'a', para: 'b' }],
  cenas: [
    {
      id: 'c1',
      etapa: 'Um',
      titulo: 'Primeira',
      explicacao: 'x',
      foco: ['a'],
      eventos: [{ id: 'e1', conexao: 'a-b', rotulo: 'GET /', tipo: 'requisicao' }],
    },
    {
      id: 'c2',
      etapa: 'Dois',
      titulo: 'Segunda',
      explicacao: 'y',
      eventos: [{ id: 'e2', conexao: 'a-b', sentido: 'volta', rotulo: '200', tipo: 'resposta' }],
      mudancas: { a: { cache: 'preenchido' } },
    },
  ],
};

describe('motor de simulação', () => {
  it('valida e aplica padrões', () => {
    const s = validarSimulacao(base);
    expect(s.cenas[0]?.eventos[0]?.sentido).toBe('ida');
    expect(s.entidades[1]?.estado).toEqual({});
  });
  it('rejeita referências quebradas e ids repetidos', () => {
    const quebrada = structuredClone(base);
    (quebrada.cenas[0]!.eventos[0] as { conexao: string }).conexao = 'nao-existe';
    expect(() => validarSimulacao(quebrada)).toThrow(/não existe/);
    const dup = structuredClone(base);
    dup.cenas[1]!.id = 'c1';
    expect(() => validarSimulacao(dup)).toThrow(/repetido/);
    const semSimpl = { ...base, simplificacoes: [] };
    expect(() => validarSimulacao(semSimpl)).toThrow();
  });
  it('previsão precisa ter a resposta correta entre as opções', () => {
    const p = structuredClone(base) as typeof base & { cenas: Record<string, unknown>[] };
    p.cenas[0]!.previsao = { pergunta: '?', opcoes: ['x', 'y'], correta: 5, explicacao: 'z' };
    expect(() => validarSimulacao(p)).toThrow();
  });
  it('estado é determinístico e voltar é recalcular', () => {
    const s = validarSimulacao(base);
    expect(estadoEm(s, 0).a).toEqual({ cache: 'vazio' });
    expect(estadoEm(s, 1).a).toEqual({ cache: 'preenchido' });
    expect(estadoEm(s, 0).a).toEqual({ cache: 'vazio' });
    expect(estadoEm(s, 99).a).toEqual({ cache: 'preenchido' });
  });
  it('passos mostram o que mudou e descrevem eventos em texto', () => {
    const s = validarSimulacao(base);
    const p = passosDaSimulacao(s);
    expect(p).toHaveLength(2);
    expect(p[1]?.mudou).toContain('A: cache: vazio → preenchido');
    expect(descreverEvento(s, s.cenas[1]!.eventos[0]!)).toBe('B → A: 200 (resposta)');
  });
});
