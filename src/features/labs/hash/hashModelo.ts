/**
 * Simulação didática de armazenamento de senhas: SHA-256 (implementação própria,
 * síncrona), sal e ataque de dicionário. Dados fictícios.
 * Na vida real use hashes LENTOS próprios para senhas (bcrypt, scrypt, Argon2) —
 * SHA-256 puro é rápido demais e serve aqui só para ilustrar.
 */

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

/** SHA-256 de um texto (UTF-8), devolvido em hexadecimal (64 caracteres). */
export function sha256(texto: string): string {
  const dados = new TextEncoder().encode(texto);
  const bits = dados.length * 8;
  const total = (((dados.length + 9 + 63) >> 6) << 6) as number;
  const m = new Uint8Array(total);
  m.set(dados);
  m[dados.length] = 0x80;
  const dv = new DataView(m.buffer);
  dv.setUint32(total - 8, Math.floor(bits / 2 ** 32));
  dv.setUint32(total - 4, bits >>> 0);
  const h = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const w = new Uint32Array(64);
  for (let o = 0; o < total; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15] as number;
      const b = w[i - 2] as number;
      const s0 = rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3);
      const s1 = rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10);
      w[i] = ((w[i - 16] as number) + s0 + (w[i - 7] as number) + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ];
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + (K[i] as number) + (w[i] as number)) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    const novo = [a, b, c, d, e, f, g, hh];
    for (let i = 0; i < 8; i++) h[i] = ((h[i] as number) + (novo[i] as number)) >>> 0;
  }
  return h.map((x) => x.toString(16).padStart(8, '0')).join('');
}

/** Quantos caracteres hexadecimais diferem entre dois hashes de mesmo tamanho. */
export function diferentes(a: string, b: string): number {
  let n = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) n++;
  return n;
}

export const DICIONARIO = [
  '123456',
  'password',
  'senha',
  'qwerty',
  'abc123',
  '111111',
  'admin',
  'letmein',
];

export interface ContaVazada {
  nome: string;
  sal: string;
  hash: string;
  /** Senha descoberta pelo dicionário (ou null). */
  quebrada: string | null;
}

export interface ResultadoVazamento {
  comSal: boolean;
  contas: ContaVazada[];
  /** Há contas diferentes com o mesmo hash? (revela senhas repetidas) */
  repetidas: boolean;
  quebradas: number;
  /** Quantos hashes o atacante precisou calcular. */
  calculos: number;
}

const salDe = (nome: string) => sha256(`sal:${nome}`).slice(0, 8);

/** Senhas fixas das três primeiras contas; a da Dani é a que o aluno escolhe. */
export function analisarVazamento(senhaDani: string, comSal: boolean): ResultadoVazamento {
  const senhas: [string, string][] = [
    ['ana', '123456'],
    ['bia', 'senha'],
    ['caio', '123456'],
    ['dani', senhaDani.slice(0, 60)],
  ];
  const tabelaSemSal = new Map(DICIONARIO.map((p) => [sha256(p), p]));
  const contas = senhas.map(([nome, senha]): ContaVazada => {
    const sal = comSal ? salDe(nome) : '';
    const hash = sha256(sal + senha);
    let quebrada: string | null = null;
    if (!comSal) quebrada = tabelaSemSal.get(hash) ?? null;
    else quebrada = DICIONARIO.find((p) => sha256(sal + p) === hash) ?? null;
    return { nome, sal, hash, quebrada };
  });
  const repetidas = new Set(contas.map((c) => c.hash)).size < contas.length;
  return {
    comSal,
    contas,
    repetidas,
    quebradas: contas.filter((c) => c.quebrada !== null).length,
    calculos: comSal ? contas.length * DICIONARIO.length : DICIONARIO.length,
  };
}

export interface PassoHash {
  titulo: string;
  etiqueta: string;
  texto: string;
  mudou: string[];
}

export function passosVazamento(r: ResultadoVazamento): PassoHash[] {
  const curto = (h: string) => `${h.slice(0, 12)}…`;
  return [
    {
      titulo: 'O banco vazou',
      etiqueta: 'Vazamento',
      texto: r.comSal
        ? 'O atacante tem a tabela: nome, sal e hash. As senhas em si NÃO estão lá, só o resultado do hash.'
        : 'O atacante tem a tabela: nome e hash. As senhas em si NÃO estão lá, só o resultado do hash.',
      mudou: r.contas.map((c) => `${c.nome}: ${curto(c.hash)}`),
    },
    {
      titulo: r.comSal ? 'Hashes repetidos somem' : 'Hashes iguais denunciam senhas iguais',
      etiqueta: 'Observação',
      texto: r.comSal
        ? 'Cada conta tem um sal próprio misturado antes do hash, então até senhas iguais geram hashes diferentes.'
        : 'Sem sal, a mesma senha sempre dá o mesmo hash. Quem vê dois hashes iguais sabe que as senhas são iguais.',
      mudou: [r.repetidas ? 'há hashes repetidos na tabela' : 'nenhum hash repetido'],
    },
    {
      titulo: 'Ataque de dicionário',
      etiqueta: 'Ataque',
      texto: r.comSal
        ? `Com sal, o atacante precisa refazer o hash de cada palavra para cada conta: ${r.contas.length} contas × ${DICIONARIO.length} palavras.`
        : `Sem sal, uma única tabela de ${DICIONARIO.length} hashes serve para todas as contas de uma vez.`,
      mudou: [`hashes calculados: ${r.calculos}`],
    },
    {
      titulo: `${r.quebradas} de ${r.contas.length} contas quebradas`,
      etiqueta: 'Resultado',
      texto:
        'O sal NÃO salva senha fraca: quem usa senha de dicionário continua exposto, só fica mais caro atacar. O que protege de verdade é senha forte somada a um hash lento (bcrypt, scrypt, Argon2).',
      mudou: r.contas.map((c) => `${c.nome}: ${c.quebrada ? `senha "${c.quebrada}"` : 'resistiu'}`),
    },
  ];
}

/** Desafio: sal ligado (senhas iguais com hashes diferentes) e a senha da Dani resiste ao dicionário. */
export function avaliarDesafioHash(
  senhaDani: string,
  comSal: boolean,
): { ok: boolean; feedback: string } {
  if (!comSal)
    return {
      ok: false,
      feedback: 'Ligue o sal: sem ele, ana e caio continuam com hashes idênticos.',
    };
  const r = analisarVazamento(senhaDani, true);
  const ana = r.contas[0];
  const caio = r.contas[2];
  if (ana?.hash === caio?.hash)
    return {
      ok: false,
      feedback: 'Ana e caio ainda têm o mesmo hash: o sal precisa ser único por conta.',
    };
  const dani = r.contas[3];
  if (dani?.quebrada)
    return {
      ok: false,
      feedback: `A senha da Dani caiu no dicionário ("${dani.quebrada}"). Escolha uma senha que não esteja na lista.`,
    };
  if (senhaDani.length < 10)
    return {
      ok: false,
      feedback:
        'A senha da Dani resistiu ao dicionário, mas é curta. Use pelo menos 10 caracteres.',
    };
  return {
    ok: true,
    feedback:
      'Correto: o sal deixou os hashes de ana e caio diferentes e a senha longa da Dani não está no dicionário. Na prática, some a isso um hash lento (Argon2/bcrypt).',
  };
}
