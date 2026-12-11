/**
 * Simulação didática de Active Directory (não é um AD de verdade): unidades organizacionais
 * (OUs), máquinas e políticas (GPOs) herdadas de cima para baixo. Domínio e máquinas FICTÍCIOS.
 *
 * Comandos:
 *   mover <PC> <OU>            (papel: Suporte)
 *   unidade mover <PC> <OU>    (papel: TI da unidade)
 *   gpo <PC>                   mostra as políticas que valem para a máquina
 *   listar                     mostra onde cada máquina está
 */

export interface OuAd {
  nome: string;
  pai: string | null;
  gpos: string[];
  unidade: boolean;
}

export const OUS: OuAd[] = [
  {
    nome: 'Computadores',
    pai: null,
    gpos: ['Política de senha', 'Antivírus obrigatório'],
    unidade: false,
  },
  { nome: 'Bloqueio', pai: 'Computadores', gpos: ['Bloquear logon'], unidade: false },
  { nome: 'Realocação', pai: 'Computadores', gpos: [], unidade: false },
  {
    nome: 'SP',
    pai: 'Computadores',
    gpos: ['Papel de parede corporativo', 'Mapear unidade Z:'],
    unidade: true,
  },
  {
    nome: 'RJ',
    pai: 'Computadores',
    gpos: ['Papel de parede corporativo', 'Bloquear USB'],
    unidade: true,
  },
];

export interface MaquinaAd {
  nome: string;
  ou: string;
}

export const MAQUINAS_INICIAIS: MaquinaAd[] = [
  { nome: 'PC-0231', ou: 'Bloqueio' },
  { nome: 'PC-0105', ou: 'SP' },
  { nome: 'PC-0310', ou: 'RJ' },
];

export interface SnapAd {
  passo: number;
  linha: number;
  maquinas: MaquinaAd[];
  saida: string[];
  explicacao: string;
  /** Máquina em foco neste passo (movida ou consultada). */
  foco: string | null;
  /** Se o passo moveu a máquina em foco. */
  moveu: boolean;
}

export interface ErroAd {
  linha: number;
  mensagem: string;
  tipo: 'sintaxe' | 'semantico' | 'limite';
}

export type ResultadoAd =
  { ok: true; snapshots: SnapAd[] } | { ok: false; erro: ErroAd; snapshots: SnapAd[] };

class Falha extends Error {
  constructor(
    public tipo: ErroAd['tipo'],
    msg: string,
  ) {
    super(msg);
  }
}

export const MAX_LINHAS = 30;

const semAcento = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const achaOu = (nome: string): OuAd | undefined =>
  OUS.find((o) => semAcento(o.nome) === semAcento(nome));

/** Políticas que valem para uma OU, da raiz até ela, cada uma com a OU de origem. */
export function gposEfetivas(ou: string): { gpo: string; origem: string }[] {
  const caminho: OuAd[] = [];
  let atual = achaOu(ou);
  while (atual) {
    caminho.unshift(atual);
    atual = atual.pai ? achaOu(atual.pai) : undefined;
  }
  return caminho.flatMap((o) => o.gpos.map((gpo) => ({ gpo, origem: o.nome })));
}

export function executarAd(fonte: string): ResultadoAd {
  const linhas = fonte.split('\n');
  const maquinas: MaquinaAd[] = MAQUINAS_INICIAIS.map((m) => ({ ...m }));
  const saida: string[] = [];
  const snaps: SnapAd[] = [];
  let passo = 0;

  const foto = (linha: number, explicacao: string, foco: string | null = null, moveu = false) =>
    snaps.push({
      passo,
      linha,
      maquinas: maquinas.map((m) => ({ ...m })),
      saida: [...saida],
      explicacao,
      foco,
      moveu,
    });
  foto(0, 'Estado inicial: PC-0231 está na OU Bloqueio, por isso o usuário não consegue entrar.');

  const maq = (nome: string): MaquinaAd => {
    const m = maquinas.find((x) => x.nome.toLowerCase() === nome.toLowerCase());
    if (!m)
      throw new Falha('semantico', `A máquina "${nome}" não existe neste domínio de exemplo.`);
    return m;
  };
  const ouDe = (nome: string): OuAd => {
    const o = achaOu(nome);
    if (!o)
      throw new Falha(
        'semantico',
        `A OU "${nome}" não existe. Use: ${OUS.map((x) => x.nome).join(', ')}.`,
      );
    return o;
  };

  if (linhas.filter((l) => l.trim() !== '' && !l.trim().startsWith('#')).length > MAX_LINHAS)
    return {
      ok: false,
      erro: {
        linha: 1,
        mensagem: `Limite de ${MAX_LINHAS} comandos nesta simulação.`,
        tipo: 'limite',
      },
      snapshots: snaps,
    };

  for (let i = 0; i < linhas.length; i++) {
    const n = i + 1;
    const l = (linhas[i] as string).trim();
    if (l === '' || l.startsWith('#')) continue;
    try {
      passo++;
      let m: RegExpExecArray | null;
      if ((m = /^(unidade\s+)?mover\s+(\S+)\s+(\S+)$/i.exec(l))) {
        const unidade = Boolean(m[1]);
        const pc = maq(m[2] as string);
        const destino = ouDe(m[3] as string);
        const origem = ouDe(pc.ou);
        if (origem.nome === destino.nome)
          throw new Falha('semantico', `${pc.nome} já está na OU ${destino.nome}.`);
        if (!unidade) {
          // Papel: Suporte
          if (origem.nome === 'Bloqueio' && destino.nome !== 'Realocação')
            throw new Falha(
              'semantico',
              `O Suporte só move da OU Bloqueio para a OU Realocação. Depois, o TI da unidade leva a máquina até a OU de origem.`,
            );
          if (origem.nome === 'Realocação')
            throw new Falha(
              'semantico',
              `Da OU Realocação para uma unidade quem move é o TI da unidade (use "unidade mover ${pc.nome} ${destino.nome}").`,
            );
        } else {
          if (origem.nome !== 'Realocação')
            throw new Falha(
              'semantico',
              `O TI da unidade só move máquinas que estão na OU Realocação (${pc.nome} está em ${origem.nome}).`,
            );
          if (!destino.unidade)
            throw new Falha(
              'semantico',
              `O TI da unidade move para uma OU de unidade (SP ou RJ), não para ${destino.nome}.`,
            );
        }
        pc.ou = destino.nome;
        const perdeu = gposEfetivas(origem.nome).filter(
          (g) => !gposEfetivas(destino.nome).some((x) => x.gpo === g.gpo),
        );
        const ganhou = gposEfetivas(destino.nome).filter(
          (g) => !gposEfetivas(origem.nome).some((x) => x.gpo === g.gpo),
        );
        foto(
          n,
          `${unidade ? 'O TI da unidade' : 'O Suporte'} moveu ${pc.nome} de ${origem.nome} para ${destino.nome}. ` +
            `A máquina herda as políticas da nova OU${perdeu.length ? ` e perde: ${perdeu.map((g) => g.gpo).join(', ')}` : ''}${ganhou.length ? `; passa a receber: ${ganhou.map((g) => g.gpo).join(', ')}` : ''}.`,
          pc.nome,
          true,
        );
      } else if ((m = /^gpo\s+(\S+)$/i.exec(l))) {
        const pc = maq(m[1] as string);
        const ef = gposEfetivas(pc.ou);
        saida.push(`${pc.nome} (${pc.ou}):`);
        for (const g of ef) saida.push(`  ${g.gpo}  ← vem de ${g.origem}`);
        foto(
          n,
          `As políticas valem de cima para baixo: ${pc.nome} recebe as da OU ${pc.ou} e as de todas as OUs acima dela. Total: ${ef.length}.`,
          pc.nome,
        );
      } else if (/^listar$/i.test(l)) {
        for (const x of maquinas) saida.push(`${x.nome} → ${x.ou}`);
        foto(n, 'Lista de onde cada máquina está agora.');
      } else {
        throw new Falha(
          'sintaxe',
          `Não entendi "${l}". Use: mover <PC> <OU>, unidade mover <PC> <OU>, gpo <PC> ou listar.`,
        );
      }
    } catch (e) {
      if (e instanceof Falha) {
        return {
          ok: false,
          erro: { linha: n, mensagem: e.message, tipo: e.tipo },
          snapshots: snaps,
        };
      }
      throw e;
    }
  }
  return { ok: true, snapshots: snaps };
}

export function passosAd(
  snaps: SnapAd[],
): { titulo: string; etiqueta: string; texto: string; mudou: string[] }[] {
  return snaps.map((s, i) => {
    const a = snaps[i - 1];
    const mudou: string[] = [];
    if (a) {
      for (const m of s.maquinas) {
        const antes = a.maquinas.find((x) => x.nome === m.nome);
        if (antes && antes.ou !== m.ou) mudou.push(`${m.nome}: ${antes.ou} → ${m.ou}`);
      }
      if (s.saida.length > a.saida.length)
        mudou.push(`console: ${s.saida.length - a.saida.length} linha(s)`);
    }
    return {
      titulo:
        i === 0
          ? 'Situação inicial'
          : s.moveu
            ? `Mover ${s.foco ?? ''}`
            : s.foco
              ? `Consultar ${s.foco}`
              : 'Listar',
      etiqueta: i === 0 ? 'Início' : s.moveu ? 'Mover' : 'Consulta',
      texto: s.explicacao,
      mudou,
    };
  });
}

export const CODIGO_INICIAL_AD = `mover PC-0231 Realocacao
unidade mover PC-0231 SP
gpo PC-0231`;

export const META_AD =
  'O PC-0231 está bloqueado. Siga o processo: o Suporte move a máquina da OU Bloqueio para a OU Realocação e o TI da unidade a leva até a OU SP. No final, a máquina não pode mais receber "Bloquear logon".';

export const DICAS_AD = [
  'Conceito: as políticas (GPOs) são herdadas de cima para baixo; mudar a máquina de OU muda as políticas que ela recebe.',
  'Direção: são dois movimentos, cada um por um papel diferente. O primeiro é "mover" (Suporte); o segundo começa com "unidade mover".',
  'Exemplo parcial: mover PC-0231 Realocacao / unidade mover PC-0231 SP. Confira com "gpo PC-0231".',
];

export const PREVISAO_AD = 'Quantas políticas (GPOs) valem para o PC-0231 no final?';

export function esperadoAd(snaps: SnapAd[]): string {
  const f = snaps[snaps.length - 1] as SnapAd;
  const m = f.maquinas.find((x) => x.nome === 'PC-0231');
  return String(m ? gposEfetivas(m.ou).length : 0);
}

export function verificarAd(snaps: SnapAd[]): { ok: boolean; feedback: string } {
  const f = snaps[snaps.length - 1] as SnapAd;
  const m = f.maquinas.find((x) => x.nome === 'PC-0231');
  if (!m) return { ok: false, feedback: 'Não achei o PC-0231.' };
  if (m.ou === 'Bloqueio')
    return {
      ok: false,
      feedback: 'O PC-0231 ainda está na OU Bloqueio. Comece movendo-o para a Realocação.',
    };
  if (m.ou === 'Realocação')
    return {
      ok: false,
      feedback:
        'Falta o último passo: o TI da unidade precisa levar o PC-0231 da Realocação para a OU SP.',
    };
  if (m.ou !== 'SP')
    return { ok: false, feedback: `O PC-0231 terminou em ${m.ou}; a unidade de origem dele é SP.` };
  return {
    ok: true,
    feedback: `Correto: PC-0231 está na OU SP, perdeu "Bloquear logon" e recebe ${gposEfetivas('SP').length} políticas. Foram dois movimentos porque cada papel só pode mover um trecho do caminho.`,
  };
}
