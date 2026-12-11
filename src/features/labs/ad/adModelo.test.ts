import { describe, expect, it } from 'vitest';
import {
  CODIGO_INICIAL_AD,
  esperadoAd,
  executarAd,
  gposEfetivas,
  passosAd,
  verificarAd,
} from './adModelo';

function ok(c: string) {
  const r = executarAd(c);
  if (!r.ok) throw new Error(r.erro.mensagem);
  return r.snapshots;
}

describe('AD didático', () => {
  it('políticas herdadas de cima para baixo', () => {
    expect(gposEfetivas('Computadores').map((g) => g.gpo)).toEqual([
      'Política de senha',
      'Antivírus obrigatório',
    ]);
    expect(gposEfetivas('Bloqueio').map((g) => g.gpo)).toContain('Bloquear logon');
    expect(gposEfetivas('SP')).toHaveLength(4);
    expect(gposEfetivas('SP')[2]).toEqual({ gpo: 'Papel de parede corporativo', origem: 'SP' });
  });
  it('o processo completo libera a máquina', () => {
    const s = ok(CODIGO_INICIAL_AD);
    expect(s).toHaveLength(4);
    expect(s[3]?.maquinas.find((m) => m.nome === 'PC-0231')?.ou).toBe('SP');
    expect(s[3]?.saida.join('\n')).not.toContain('Bloquear logon');
    expect(esperadoAd(s)).toBe('4');
    expect(verificarAd(s).ok).toBe(true);
    expect(passosAd(s)).toHaveLength(4);
  });
  it('explica o que a máquina perde e ganha', () => {
    const s = ok('mover PC-0231 Realocacao');
    expect(s[1]?.explicacao).toContain('perde: Bloquear logon');
  });
  it('o Suporte não pula a Realocação', () => {
    expect(executarAd('mover PC-0231 SP')).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico', linha: 1 },
    });
  });
  it('só o TI da unidade move da Realocação, e só para unidades', () => {
    expect(executarAd('mover PC-0231 Realocacao\nmover PC-0231 SP')).toMatchObject({
      ok: false,
      erro: { linha: 2 },
    });
    expect(executarAd('unidade mover PC-0231 SP')).toMatchObject({ ok: false });
    expect(executarAd('mover PC-0231 Realocacao\nunidade mover PC-0231 Bloqueio')).toMatchObject({
      ok: false,
    });
  });
  it('erros de nome e de sintaxe', () => {
    expect(executarAd('mover PC-9 SP')).toMatchObject({ ok: false, erro: { tipo: 'semantico' } });
    expect(executarAd('mover PC-0105 Marte')).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    expect(executarAd('apagar tudo')).toMatchObject({ ok: false, erro: { tipo: 'sintaxe' } });
  });
  it('desafio: dicas para cada estado incompleto', () => {
    expect(verificarAd(ok('listar')).feedback).toContain('Bloqueio');
    expect(verificarAd(ok('mover PC-0231 Realocacao')).feedback).toContain('TI da unidade');
  });
  it('aceita nomes sem acento e gpo/listar', () => {
    const s = ok('gpo pc-0105\nlistar');
    expect(s[1]?.saida[0]).toBe('PC-0105 (SP):');
    expect(s[2]?.saida.some((l) => l.includes('PC-0310 → RJ'))).toBe(true);
  });
});
