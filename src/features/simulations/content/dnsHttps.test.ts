import { describe, expect, it } from 'vitest';
import { estadoEm } from '../engine/engine';
import { SIM_FALHA, SIM_NORMAL } from './dnsHttps';

describe('piloto DNS, TCP e HTTPS', () => {
  it('fluxo normal: 5 cenas na ordem DNS → TCP → TLS → HTTP', () => {
    expect(SIM_NORMAL.cenas.map((c) => c.etapa)).toEqual(['Endereço', 'DNS', 'TCP', 'TLS', 'HTTP']);
  });
  it('TCP faz o aperto de mão de 3 vias e abre a conexão nos dois lados', () => {
    const tcp = SIM_NORMAL.cenas.find((c) => c.id === 'tcp')!;
    expect(tcp.eventos.map((e) => e.rotulo)).toEqual(['SYN', 'SYN-ACK', 'ACK']);
    const antes = estadoEm(SIM_NORMAL, 1);
    const depois = estadoEm(SIM_NORMAL, 2);
    expect(antes.navegador?.tcp).toBeUndefined();
    expect(depois.navegador?.tcp).toBe('ESTABLISHED');
    expect(depois.servidor?.tcp).toBe('ESTABLISHED');
  });
  it('só IPs e nomes reservados para documentação', () => {
    const txt = JSON.stringify([SIM_NORMAL, SIM_FALHA]);
    const ips = txt.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) ?? [];
    for (const ip of ips) expect(/^(192\.0\.2|203\.0\.113|198\.51\.100)\./.test(ip)).toBe(true);
    expect(txt).not.toMatch(/\.com\b/);
  });
  it('na falha nenhum SYN é enviado e o erro aparece no navegador', () => {
    const rotulos = SIM_FALHA.cenas.flatMap((c) => c.eventos.map((e) => e.rotulo));
    expect(rotulos.some((r) => r === 'SYN')).toBe(false);
    expect(estadoEm(SIM_FALHA, 1).navegador?.erro).toContain('timeout');
    expect(SIM_FALHA.cenas.some((c) => c.eventos.some((e) => e.tipo === 'falha'))).toBe(true);
  });
  it('toda previsão aponta uma opção válida e explica', () => {
    for (const c of [...SIM_NORMAL.cenas, ...SIM_FALHA.cenas]) {
      if (c.previsao) {
        expect(c.previsao.correta).toBeLessThan(c.previsao.opcoes.length);
        expect(c.previsao.explicacao.length).toBeGreaterThan(20);
      }
    }
  });
});
