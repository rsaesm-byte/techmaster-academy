/**
 * Motor determinístico: estado = estado inicial + mudanças das cenas até o índice.
 * Funções puras; voltar/repetir é só recalcular, sem timers nem estado escondido.
 */
import type { PassoInfo } from '@/features/labs/passos/tipos';
import type { Simulacao } from './schema';

export type EstadoSim = Record<string, Record<string, string>>;

export function estadoEm(sim: Simulacao, indice: number): EstadoSim {
  const estado: EstadoSim = {};
  for (const e of sim.entidades) estado[e.id] = { ...e.estado };
  for (let i = 0; i <= Math.min(indice, sim.cenas.length - 1); i++) {
    const cena = sim.cenas[i];
    if (!cena) continue;
    for (const [id, mud] of Object.entries(cena.mudancas))
      estado[id] = { ...(estado[id] ?? {}), ...mud };
  }
  return estado;
}

/** Cenas viram passos para reaproveitar o PainelPassos (trilha, autoplay, atalhos). */
export function passosDaSimulacao(sim: Simulacao): PassoInfo[] {
  return sim.cenas.map((cena, i) => {
    const antes = estadoEm(sim, i - 1);
    const depois = estadoEm(sim, i);
    const mudou: string[] = [];
    for (const [id, vals] of Object.entries(depois)) {
      for (const [k, v] of Object.entries(vals)) {
        const a = antes[id]?.[k];
        if (a !== v) {
          const nome = sim.entidades.find((e) => e.id === id)?.nome ?? id;
          mudou.push(a === undefined ? `${nome}: ${k} = ${v}` : `${nome}: ${k}: ${a} → ${v}`);
        }
      }
    }
    for (const ev of cena.eventos) mudou.push(`mensagem: ${ev.rotulo}`);
    return { titulo: cena.titulo, etiqueta: cena.etapa, texto: cena.explicacao, mudou };
  });
}

/** Descrição textual equivalente de um evento (acessibilidade + lista da cena). */
export function descreverEvento(
  sim: Simulacao,
  ev: Simulacao['cenas'][number]['eventos'][number],
): string {
  const con = sim.conexoes.find((c) => c.id === ev.conexao);
  const nome = (id?: string) => sim.entidades.find((e) => e.id === id)?.nome ?? '?';
  const [de, para] = ev.sentido === 'ida' ? [con?.de, con?.para] : [con?.para, con?.de];
  const tipo = { requisicao: 'requisição', resposta: 'resposta', alerta: 'alerta', falha: 'falha' }[
    ev.tipo
  ];
  return `${nome(de)} → ${nome(para)}: ${ev.rotulo} (${tipo})`;
}
