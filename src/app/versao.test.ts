import { beforeEach, describe, expect, it } from 'vitest';
import {
  adiarAviso,
  avisoAdiado,
  fimDoAdiamento,
  formatarVersao,
  haVersaoNova,
} from '@/app/versao';

describe('versão do app', () => {
  beforeEach(() => localStorage.clear());

  it('formata o identificador em data e hora legíveis', () => {
    expect(formatarVersao('20261229.1512')).toBe('29/12 às 15:12');
    expect(formatarVersao('20261229.1512', true)).toBe('29/12/2026 às 15:12');
    expect(formatarVersao('dev')).toBe('dev');
  });

  it('só há versão nova quando o servidor informa outra e não é o modo dev', () => {
    expect(haVersaoNova('20261230.0900', '20261229.1512')).toBe(true);
    expect(haVersaoNova('20261229.1512', '20261229.1512')).toBe(false);
    expect(haVersaoNova(null, '20261229.1512')).toBe(false);
    expect(haVersaoNova('20261230.0900', 'dev')).toBe(false);
  });

  it('calcula o fim do adiamento', () => {
    const agora = new Date(2026, 11, 29, 15, 0, 0);
    expect(fimDoAdiamento('1h', agora) - agora.getTime()).toBe(3_600_000);
    expect(fimDoAdiamento('4h', agora) - agora.getTime()).toBe(4 * 3_600_000);
    const amanha = new Date(fimDoAdiamento('amanha', agora));
    expect([amanha.getDate(), amanha.getHours()]).toEqual([30, 8]);
  });

  it('o adiamento vale só para a mesma versão', () => {
    adiarAviso('20261230.0900', '1h');
    expect(avisoAdiado('20261230.0900')).toBe(true);
    expect(avisoAdiado('20261231.1000')).toBe(false);
    expect(avisoAdiado('20261230.0900', Date.now() + 2 * 3_600_000)).toBe(false);
  });
});
