/**
 * Contrato de conteúdo das simulações por cenas (dados, não código).
 * Uma aula nova é um objeto que passa por `validarSimulacao`; o player genérico a exibe.
 */
import { z } from 'zod';

const Id = z.string().regex(/^[a-z][a-z0-9-]*$/, 'use letras minúsculas, números e hífen');
const Campos = z.record(z.string(), z.string());

export const TIPOS_ENTIDADE = [
  'navegador',
  'resolvedor',
  'roteador',
  'servidor',
  'terminal',
] as const;
export const TIPOS_EVENTO = ['requisicao', 'resposta', 'alerta', 'falha'] as const;

export const EntidadeSchema = z.object({
  id: Id,
  nome: z.string().min(1),
  tipo: z.enum(TIPOS_ENTIDADE),
  x: z.number().min(0).max(640),
  y: z.number().min(0).max(300),
  /** Estado inicial mostrado no inspector (chave → valor). */
  estado: Campos.default({}),
});

export const ConexaoSchema = z.object({
  id: Id,
  de: Id,
  para: Id,
  /** Caminho lógico (ex.: navegador ↔ servidor passando pelo roteador): desenhado curvo e tracejado. */
  logica: z.boolean().default(false),
});

export const EventoSchema = z.object({
  id: Id,
  conexao: Id,
  /** `ida` vai de `de` para `para`; `volta` faz o caminho oposto. */
  sentido: z.enum(['ida', 'volta']).default('ida'),
  rotulo: z.string().min(1).max(40),
  tipo: z.enum(TIPOS_EVENTO),
  /** Campos do pacote/mensagem, exibidos no inspector. */
  campos: Campos.default({}),
});

export const PrevisaoSchema = z
  .object({
    pergunta: z.string().min(1),
    opcoes: z.array(z.string().min(1)).min(2).max(4),
    correta: z.number().int().min(0),
    explicacao: z.string().min(1),
  })
  .refine((p) => p.correta < p.opcoes.length, { message: 'correta fora das opções' });

export const CenaSchema = z.object({
  id: Id,
  /** Etiqueta curta da etapa (aparece na trilha): "DNS", "TCP"… */
  etapa: z.string().min(1).max(14),
  titulo: z.string().min(1),
  explicacao: z.string().min(1),
  /** Entidades em destaque nesta cena. */
  foco: z.array(Id).default([]),
  eventos: z.array(EventoSchema).default([]),
  /** Mudanças de estado aplicadas ao ENTRAR na cena: entidade → chave → valor. */
  mudancas: z.record(Id, Campos).default({}),
  previsao: PrevisaoSchema.optional(),
});

export const SimulacaoSchema = z.object({
  id: Id,
  versao: z.number().int().min(1),
  titulo: z.string().min(1),
  objetivos: z.array(z.string().min(1)).min(1),
  /** O que foi simplificado em relação ao sistema real (obrigatório: honestidade didática). */
  simplificacoes: z.array(z.string().min(1)).min(1),
  entidades: z.array(EntidadeSchema).min(1),
  conexoes: z.array(ConexaoSchema),
  cenas: z.array(CenaSchema).min(1),
});

export type Entidade = z.infer<typeof EntidadeSchema>;
export type Conexao = z.infer<typeof ConexaoSchema>;
export type Evento = z.infer<typeof EventoSchema>;
export type Cena = z.infer<typeof CenaSchema>;
export type Simulacao = z.infer<typeof SimulacaoSchema>;
export type Previsao = z.infer<typeof PrevisaoSchema>;

/** Valida forma E integridade referencial (ids únicos, conexões e focos existentes). */
export function validarSimulacao(dados: unknown): Simulacao {
  const sim = SimulacaoSchema.parse(dados);
  const dup = (ids: string[], o: string) => {
    const repetido = ids.find((id, i) => ids.indexOf(id) !== i);
    if (repetido) throw new Error(`${o}: id repetido "${repetido}"`);
  };
  const ents = sim.entidades.map((e) => e.id);
  const cons = sim.conexoes.map((c) => c.id);
  dup(ents, 'entidades');
  dup(cons, 'conexoes');
  dup(
    sim.cenas.map((c) => c.id),
    'cenas',
  );
  dup(
    sim.cenas.flatMap((c) => c.eventos.map((e) => e.id)),
    'eventos',
  );
  for (const c of sim.conexoes)
    for (const id of [c.de, c.para])
      if (!ents.includes(id)) throw new Error(`conexão ${c.id}: entidade "${id}" não existe`);
  for (const cena of sim.cenas) {
    for (const f of cena.foco)
      if (!ents.includes(f)) throw new Error(`cena ${cena.id}: foco "${f}" não existe`);
    for (const e of cena.eventos)
      if (!cons.includes(e.conexao))
        throw new Error(`cena ${cena.id}: conexão "${e.conexao}" não existe`);
    for (const id of Object.keys(cena.mudancas))
      if (!ents.includes(id)) throw new Error(`cena ${cena.id}: mudança em "${id}" inexistente`);
  }
  return sim;
}
