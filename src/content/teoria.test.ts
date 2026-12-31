import { describe, expect, it } from 'vitest';
import { catalogo } from '@/content';
import { carregarTeoria } from '@/content/teoria';
import { DISCIPLINAS_COM_TEORIA, temTeoria } from '@/content/teoria-disciplinas';
import { aulasComTeoria } from '@/content/teoria-indice';

const CORES = ['azul', 'verde', 'ambar', 'rosa', 'roxo', 'ciano', 'vermelho'];
const LINGUAGENS = [
  'pseudocodigo',
  'javascript',
  'python',
  'html',
  'css',
  'java',
  'csharp',
  'cpp',
  'shell',
  'powershell',
  'sql',
];

const CHAVES_TECNICAS = new Set(['tipo', 'variante', 'cor', 'icone', 'id', 'linguagem', 'aulaId']);

/** Conta só as palavras do texto lido pela pessoa (ignora nomes de campos e códigos de cor). */
function palavras(o: unknown): number {
  if (typeof o === 'string') return o.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(o)) return o.reduce((n: number, x) => n + palavras(x), 0);
  if (o && typeof o === 'object')
    return Object.entries(o).reduce(
      (n, [k, v]) => n + (CHAVES_TECNICAS.has(k) ? 0 : palavras(v)),
      0,
    );
  return 0;
}

describe('páginas de teoria', () => {
  const ids = aulasComTeoria();

  it('existe teoria para pelo menos uma aula', () => {
    expect(ids.length).toBeGreaterThan(0);
  });

  it('as disciplinas listadas têm teoria em TODAS as aulas, e todo arquivo pertence a uma delas', () => {
    const comArquivo = new Set(ids);
    for (const d of catalogo.disciplinas) {
      const aulasDaDisciplina = d.modulos.flatMap((m) => m.aulas);
      if (DISCIPLINAS_COM_TEORIA.has(d.id)) {
        for (const a of aulasDaDisciplina) {
          expect(comArquivo.has(a), `falta a teoria de ${a}`).toBe(true);
          expect(temTeoria(a)).toBe(true);
        }
      }
    }
    for (const id of ids)
      expect(temTeoria(id), `${id} não está em DISCIPLINAS_COM_TEORIA`).toBe(true);
  });

  it.each(ids)('%s: estrutura, cores, tabelas e tamanho', async (id) => {
    const aula = catalogo.aulas.get(id);
    expect(aula, `aula ${id} não existe no catálogo`).toBeDefined();
    const t = await carregarTeoria(id);
    expect(t?.aulaId).toBe(id);
    expect(t!.resumo.length).toBeGreaterThan(40);
    expect(t!.abas.length).toBeGreaterThanOrEqual(4);
    const abaIds = new Set(t!.abas.map((a) => a.id));
    expect(abaIds.size).toBe(t!.abas.length);
    let total = 0;
    for (const aba of t!.abas) {
      expect(CORES).toContain(aba.cor);
      expect(aba.secoes.length).toBeGreaterThanOrEqual(1);
      for (const s of aba.secoes) {
        expect(s.blocos.length).toBeGreaterThanOrEqual(1);
        for (const b of s.blocos) {
          if (b.tipo === 'tabela') {
            for (const l of b.linhas) expect(l.length).toBe(b.cabecalho.length);
          }
          if (b.tipo === 'codigo') expect(LINGUAGENS).toContain(b.linguagem);
          if (b.tipo === 'lista') expect(b.itens.length).toBeGreaterThan(0);
        }
        total += palavras(s.blocos);
      }
    }
    // "Completa": uma página de teoria precisa ter corpo de verdade, não algumas linhas.
    expect(total).toBeGreaterThanOrEqual(800);
    const variantes = new Set(
      t!.abas.flatMap((a) => a.secoes.flatMap((s) => s.blocos)).map((b) => b.tipo),
    );
    expect(variantes.has('destaque')).toBe(true);
    expect(variantes.has('tabela')).toBe(true);
  });
});
