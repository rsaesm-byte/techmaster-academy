/**
 * Laboratório didático de sub-redes IPv4 (CIDR): dividir uma rede em partes iguais.
 * Só cálculo com números; nenhuma rede real é consultada.
 */
import {
  analisar,
  ipParaNumero,
  ipTexto,
  lerIp,
  numeroParaIp,
  type Analise,
  type Octetos,
} from '@/engines/computacao/rede';
import type { PassoInfo } from '../passos/tipos';

export const REDE_INICIAL = '192.168.10.0/24';
export const PREFIXO_INICIAL = 26;
export const MAX_LISTADAS = 16;

export interface Subrede {
  indice: number;
  rede: string;
  primeiro: string;
  ultimo: string;
  broadcast: string;
}

export interface ResultadoSubredes {
  rede: string;
  prefixoOriginal: number;
  novoPrefixo: number;
  original: Analise;
  bitsEmprestados: number;
  quantidade: number;
  /** Endereços em cada sub-rede (inclui rede e broadcast). */
  tamanho: number;
  hostsPorSubrede: number;
  /** Primeiras sub-redes (no máximo MAX_LISTADAS). */
  subredes: Subrede[];
}

export type DivisaoSubredes =
  { ok: true; resultado: ResultadoSubredes } | { ok: false; erro: string };

export function lerRede(texto: string): { ip: Octetos; prefixo: number } | null {
  const m = /^\s*([\d.]+)\s*\/\s*(\d{1,2})\s*$/.exec(texto);
  if (!m) return null;
  const ip = lerIp(m[1] ?? '');
  const prefixo = Number(m[2]);
  if (!ip || prefixo < 8 || prefixo > 30) return null;
  return { ip, prefixo };
}

export function dividir(redeTexto: string, novoPrefixo: number): DivisaoSubredes {
  const lida = lerRede(redeTexto);
  if (!lida)
    return {
      ok: false,
      erro: 'Escreva a rede como IP/prefixo, por exemplo 192.168.10.0/24 (prefixo entre 8 e 30).',
    };
  if (!Number.isInteger(novoPrefixo) || novoPrefixo > 30 || novoPrefixo < 1)
    return { ok: false, erro: 'O novo prefixo precisa ser um número entre 1 e 30.' };
  if (novoPrefixo <= lida.prefixo)
    return {
      ok: false,
      erro: `Para dividir uma /${lida.prefixo} o novo prefixo precisa ser MAIOR que ${lida.prefixo} (mais bits de rede = redes menores).`,
    };
  const original = analisar(lida.ip, lida.prefixo);
  if (!original) return { ok: false, erro: 'Rede inválida.' };
  const bits = novoPrefixo - lida.prefixo;
  const quantidade = 2 ** bits;
  const tamanho = 2 ** (32 - novoPrefixo);
  const base = ipParaNumero(original.rede);
  const subredes: Subrede[] = [];
  for (let i = 0; i < Math.min(quantidade, MAX_LISTADAS); i++) {
    const ini = base + i * tamanho;
    subredes.push({
      indice: i + 1,
      rede: ipTexto(numeroParaIp(ini)),
      primeiro: ipTexto(numeroParaIp(ini + 1)),
      ultimo: ipTexto(numeroParaIp(ini + tamanho - 2)),
      broadcast: ipTexto(numeroParaIp(ini + tamanho - 1)),
    });
  }
  return {
    ok: true,
    resultado: {
      rede: `${ipTexto(original.rede)}/${lida.prefixo}`,
      prefixoOriginal: lida.prefixo,
      novoPrefixo,
      original,
      bitsEmprestados: bits,
      quantidade,
      tamanho,
      hostsPorSubrede: tamanho - 2,
      subredes,
    },
  };
}

export function passosSubredes(r: ResultadoSubredes): PassoInfo[] {
  const primeira = r.subredes[0];
  const ultima = r.subredes[r.subredes.length - 1];
  return [
    {
      titulo: 'A rede original',
      etiqueta: 'Rede',
      texto: `A rede ${r.rede} tem ${r.prefixoOriginal} bits fixos de rede e ${32 - r.prefixoOriginal} bits livres para equipamentos: ${r.original.hosts.toLocaleString('pt-BR')} equipamentos possíveis.`,
      mudou: [
        `máscara ${ipTexto(r.original.mascara)}`,
        `broadcast ${ipTexto(r.original.broadcast)}`,
      ],
    },
    {
      titulo: `Pegar ${r.bitsEmprestados} bit${r.bitsEmprestados > 1 ? 's' : ''} emprestado${r.bitsEmprestados > 1 ? 's' : ''}`,
      etiqueta: 'Bits',
      texto: `Para dividir, "empresta-se" bits da parte dos equipamentos e passa-se a usá-los como parte da rede: /${r.prefixoOriginal} vira /${r.novoPrefixo}. Cada bit emprestado dobra a quantidade de sub-redes.`,
      mudou: [`2^${r.bitsEmprestados} = ${r.quantidade.toLocaleString('pt-BR')} sub-redes`],
    },
    {
      titulo: 'Tamanho de cada sub-rede',
      etiqueta: 'Tamanho',
      texto: `Sobraram ${32 - r.novoPrefixo} bits para equipamentos: 2^${32 - r.novoPrefixo} = ${r.tamanho.toLocaleString('pt-BR')} endereços por sub-rede. Dois deles não vão para equipamentos: o primeiro (endereço da rede) e o último (broadcast).`,
      mudou: [`${r.hostsPorSubrede.toLocaleString('pt-BR')} equipamentos por sub-rede`],
    },
    {
      titulo: 'As sub-redes',
      etiqueta: 'Resultado',
      texto:
        `Cada sub-rede começa onde a anterior termina: o salto é de ${r.tamanho.toLocaleString('pt-BR')} endereços. ${r.quantidade > MAX_LISTADAS ? `São ${r.quantidade.toLocaleString('pt-BR')} no total; a tabela mostra só as ${MAX_LISTADAS} primeiras.` : ''}`.trim(),
      mudou: [
        primeira ? `1ª: ${primeira.rede}/${r.novoPrefixo}` : '',
        ultima && ultima !== primeira ? `última listada: ${ultima.rede}/${r.novoPrefixo}` : '',
      ].filter(Boolean),
    },
  ];
}

export const REDE_DESAFIO = '192.168.10.0/24';

/** Desafio: dividir 192.168.10.0/24 em pelo menos 4 sub-redes com pelo menos 50 equipamentos cada. */
export function avaliarDesafioSubredes(
  redeTexto: string,
  novoPrefixo: number,
): { ok: boolean; feedback: string } {
  const d = dividir(redeTexto, novoPrefixo);
  if (!d.ok) return { ok: false, feedback: d.erro };
  const r = d.resultado;
  if (r.rede !== REDE_DESAFIO)
    return { ok: false, feedback: `O desafio usa a rede ${REDE_DESAFIO}. Volte a ela.` };
  if (r.quantidade < 4)
    return {
      ok: false,
      feedback: `Só saem ${r.quantidade} sub-redes e o setor precisa de 4. Empreste mais bits (prefixo maior).`,
    };
  if (r.hostsPorSubrede < 50)
    return {
      ok: false,
      feedback: `Cada sub-rede ficou com ${r.hostsPorSubrede} equipamentos, menos que os 50 exigidos. Você emprestou bits demais.`,
    };
  return {
    ok: true,
    feedback: `Correto: /${r.novoPrefixo} dá ${r.quantidade} sub-redes de ${r.hostsPorSubrede} equipamentos cada. Um bit a mais (/${r.novoPrefixo + 1}) dobraria as sub-redes, mas cortaria os equipamentos pela metade.`,
  };
}
