/**
 * Incidente didático de DNS: o computador aponta para um servidor DNS que não responde.
 * O aluno coleta evidência (nslookup simulado), diagnostica, corrige a configuração e valida.
 * Nenhum comando real é executado: é só uma função pura sobre texto.
 */
export const DNS_RUIM = '203.0.113.99';
export const DNS_BOM = '192.0.2.53';
export const HOST = 'portal.exemplo.test';
export const IP_SITE = '203.0.113.10';

export const OPCOES_DNS = [
  { valor: '203.0.113.99', rotulo: '203.0.113.99 (servidor antigo)' },
  { valor: '192.0.2.53', rotulo: '192.0.2.53 (resolvedor da empresa)' },
  { valor: '198.51.100.7', rotulo: '198.51.100.7 (não identificado)' },
] as const;

export const CAUSAS = [
  { id: 'web', rotulo: 'O servidor web está fora do ar' },
  { id: 'dns', rotulo: 'O DNS configurado não responde' },
  { id: 'cert', rotulo: 'O certificado do site expirou' },
] as const;

export interface SaidaNslookup {
  linhas: string[];
  /** 'ok' resolveu; 'timeout' sem resposta; 'nxdomain' nome inexistente; 'erro' comando inválido. */
  resultado: 'ok' | 'timeout' | 'nxdomain' | 'erro';
}

/** `nslookup <nome> [servidor]` — se omitir o servidor, usa o DNS configurado na máquina. */
export function nslookup(comando: string, dnsConfigurado: string): SaidaNslookup {
  const partes = comando.trim().split(/\s+/);
  if (partes[0]?.toLowerCase() !== 'nslookup' || partes.length < 2 || partes.length > 3)
    return {
      resultado: 'erro',
      linhas: ['Uso: nslookup <nome> [servidor]. Exemplo: nslookup portal.exemplo.test'],
    };
  const nome = (partes[1] as string).toLowerCase();
  const servidor = partes[2] ?? dnsConfigurado;
  const cab = [`Servidor:  ${servidor}`];
  if (servidor !== DNS_BOM)
    return {
      resultado: 'timeout',
      linhas: [
        ...cab,
        `DNS request timed out.`,
        `*** Sem resposta de ${servidor} ao procurar ${nome}`,
      ],
    };
  if (nome !== HOST)
    return {
      resultado: 'nxdomain',
      linhas: [...cab, `*** ${servidor} não encontrou ${nome}: Non-existent domain (NXDOMAIN)`],
    };
  return { resultado: 'ok', linhas: [...cab, `Nome:      ${HOST}`, `Endereço:  ${IP_SITE}`] };
}

export interface EstadoIncidente {
  dns: string;
  /** Rodou um nslookup que acabou em timeout (evidência do problema)? */
  viuTimeout: boolean;
  causa: string | null;
  /** Já testou o site depois de configurar? */
  testou: boolean;
}

export const INCIDENTE_INICIAL: EstadoIncidente = {
  dns: DNS_RUIM,
  viuTimeout: false,
  causa: null,
  testou: false,
};

export function testarSite(dns: string): { ok: boolean; mensagem: string } {
  return dns === DNS_BOM
    ? { ok: true, mensagem: `Página aberta: o DNS devolveu ${IP_SITE} e a conexão funcionou.` }
    : { ok: false, mensagem: `Erro: servidor não encontrado (o DNS ${dns} não respondeu).` };
}

export function avaliarIncidente(e: EstadoIncidente): { ok: boolean; feedback: string } {
  if (!e.viuTimeout)
    return {
      ok: false,
      feedback:
        'Antes de concluir, reúna evidência: rode "nslookup portal.exemplo.test" e veja o que acontece com o DNS atual.',
    };
  if (e.causa !== 'dns')
    return {
      ok: false,
      feedback:
        'Escolha a causa provável. Dica: o nslookup deu timeout no DNS configurado, e o servidor web nem chegou a ser contatado.',
    };
  if (e.dns !== DNS_BOM)
    return {
      ok: false,
      feedback:
        'A causa está certa; agora corrija a configuração do DNS para o resolvedor da empresa.',
    };
  if (!e.testou)
    return { ok: false, feedback: 'Falta validar: use "Testar o site" depois de corrigir.' };
  return {
    ok: true,
    feedback:
      'Correto: evidência (timeout no nslookup), causa (DNS que não responde), correção (192.0.2.53) e validação. Em campo, é o mesmo roteiro: reproduzir, isolar, corrigir, validar.',
  };
}
