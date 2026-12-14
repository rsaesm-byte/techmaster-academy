import { describe, expect, it } from 'vitest';
import { avaliarPipeline, carregar, LOTE } from './pipelineModelo';

describe('carga com e sem upsert', () => {
  it('sem upsert duplica a cada execução', () => {
    const d = carregar(carregar([], LOTE, false), LOTE, false);
    expect(d).toHaveLength(6);
  });
  it('com upsert repetir não muda o resultado (idempotência)', () => {
    const uma = carregar([], LOTE, true);
    const duas = carregar(uma, LOTE, true);
    expect(duas).toEqual(uma);
    expect(duas).toHaveLength(3);
  });
  it('upsert atualiza o valor do mesmo id', () => {
    const d = carregar([{ id: 2, valor: 'velho' }], LOTE, true);
    expect(d.find((r) => r.id === 2)?.valor).toBe('chamado em atendimento');
  });
  it('avalia as duas situações e exige duas execuções', () => {
    const dup = carregar(carregar([], LOTE, false), LOTE, false);
    const ok = carregar(carregar([], LOTE, true), LOTE, true);
    expect(avaliarPipeline('duplicou', dup, 2).ok).toBe(true);
    expect(avaliarPipeline('sem-duplicar', dup, 2).ok).toBe(false);
    expect(avaliarPipeline('sem-duplicar', ok, 2).ok).toBe(true);
    expect(avaliarPipeline('duplicou', ok, 2).ok).toBe(false);
    expect(avaliarPipeline('sem-duplicar', ok, 1).ok).toBe(false);
  });
});
