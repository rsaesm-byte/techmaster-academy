import { describe, expect, it } from 'vitest';
import {
  avaliarIncidente,
  DNS_BOM,
  DNS_RUIM,
  INCIDENTE_INICIAL,
  nslookup,
  testarSite,
} from './incidenteDns';

describe('incidente de DNS', () => {
  it('nslookup no DNS ruim dá timeout; no bom resolve', () => {
    expect(nslookup('nslookup portal.exemplo.test', DNS_RUIM).resultado).toBe('timeout');
    const ok = nslookup('nslookup portal.exemplo.test', DNS_BOM);
    expect(ok.resultado).toBe('ok');
    expect(ok.linhas.join('\n')).toContain('203.0.113.10');
  });
  it('servidor explícito sobrepõe o configurado', () => {
    expect(nslookup(`nslookup portal.exemplo.test ${DNS_BOM}`, DNS_RUIM).resultado).toBe('ok');
  });
  it('nome inexistente é NXDOMAIN e comando inválido é erro', () => {
    expect(nslookup('nslookup portal.exemplo.tset', DNS_BOM).resultado).toBe('nxdomain');
    expect(nslookup('ping portal.exemplo.test', DNS_BOM).resultado).toBe('erro');
    expect(nslookup('nslookup', DNS_BOM).resultado).toBe('erro');
  });
  it('testar o site só funciona com o DNS certo', () => {
    expect(testarSite(DNS_RUIM).ok).toBe(false);
    expect(testarSite(DNS_BOM).ok).toBe(true);
  });
  it('o desafio exige evidência, causa, correção e validação, nessa lógica', () => {
    const e = { ...INCIDENTE_INICIAL };
    expect(avaliarIncidente(e).feedback).toContain('evidência');
    e.viuTimeout = true;
    expect(avaliarIncidente(e).feedback).toContain('causa');
    e.causa = 'web';
    expect(avaliarIncidente(e).ok).toBe(false);
    e.causa = 'dns';
    expect(avaliarIncidente(e).feedback).toContain('corrija');
    e.dns = DNS_BOM;
    expect(avaliarIncidente(e).feedback).toContain('validar');
    e.testou = true;
    expect(avaliarIncidente(e).ok).toBe(true);
  });
});
