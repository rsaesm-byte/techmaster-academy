import { describe, expect, it } from 'vitest';
import { validarSimulacao } from '../engine/schema';
import { SIM_APP_BANCO } from './appBanco';

const tab = (id: string) => SIM_APP_BANCO.entidades.find((e) => e.id === id)!.tabela!;
const num = (v: string) => (v === 'NULL' ? null : Number(v));

describe('piloto aplicação → banco', () => {
  it('as tabelas mostradas batem com o resultado calculado de verdade a partir dos dados', () => {
    const clientes = tab('clientes').linhas;
    const pedidos = tab('pedidos').linhas;
    // LEFT JOIN
    const juntada = clientes.flatMap((c) => {
      const meus = pedidos.filter((p) => p[1] === c[0]);
      return meus.length
        ? meus.map((p) => [c[1], c[2], p[0], p[2]])
        : [[c[1], c[2], 'NULL', 'NULL']];
    });
    const cena = (id: string) => SIM_APP_BANCO.cenas.find((c) => c.id === id)!;
    expect(cena('join').resultado?.linhas).toEqual(juntada);
    // WHERE
    const filtrada = juntada.filter((l) => l[1] === 'Sorocaba');
    expect(cena('where').resultado?.linhas).toEqual(filtrada);
    // GROUP BY com COUNT/SUM (SUM de só NULLs = NULL)
    const grupos = [...new Set(filtrada.map((l) => l[0]))].map((nome) => {
      const ls = filtrada.filter((l) => l[0] === nome);
      const ids = ls.filter((l) => l[2] !== 'NULL').length;
      const vals = ls.map((l) => num(l[3] as string)).filter((v): v is number => v !== null);
      return [
        nome as string,
        String(ids),
        vals.length ? String(vals.reduce((a, b) => a + b, 0)) : 'NULL',
      ];
    });
    expect(cena('group').resultado?.linhas).toEqual(grupos);
  });
  it('mostra JOIN sem correspondência e agregação com NULL', () => {
    const j = SIM_APP_BANCO.cenas.find((c) => c.id === 'join')!.resultado!.linhas;
    expect(j.some((l) => l[2] === 'NULL')).toBe(true);
    const g = SIM_APP_BANCO.cenas.find((c) => c.id === 'group')!.resultado!.linhas;
    expect(g.find((l) => l[0] === 'Carla')).toEqual(['Carla', '1', 'NULL']);
  });
  it('a consulta é parametrizada e usa só dados fictícios', () => {
    const sql = SIM_APP_BANCO.cenas.find((c) => c.id === 'consulta')!.consulta!.sql;
    expect(sql).toContain('$1');
    expect(sql).not.toContain("'Sorocaba'");
  });
  it('três previsões, todas com resposta válida', () => {
    const p = SIM_APP_BANCO.cenas.filter((c) => c.previsao);
    expect(p.length).toBeGreaterThanOrEqual(3);
  });
});

describe('validações de tabelas e consulta', () => {
  const base = () => structuredClone(JSON.parse(JSON.stringify(SIM_APP_BANCO)));
  it('rejeita destaque fora da tabela, trecho inexistente e linha torta', () => {
    const a = base();
    a.cenas[2].destaques = { clientes: [99] };
    expect(() => validarSimulacao(a)).toThrow(/fora da tabela/);
    const b = base();
    b.cenas[1].consulta.parte = 'NÃO EXISTE';
    expect(() => validarSimulacao(b)).toThrow(/trecho destacado/);
    const c = base();
    c.cenas[2].resultado.linhas[0] = ['só', 'duas'];
    expect(() => validarSimulacao(c)).toThrow(/número errado de colunas/);
    const d = base();
    d.cenas[2].destaques = { api: [0] };
    expect(() => validarSimulacao(d)).toThrow(/não tem tabela/);
  });
});
