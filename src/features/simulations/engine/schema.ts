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
  'banco',
  'tabela',
] as const;
export const TIPOS_EVENTO = ['requisicao', 'resposta', 'alerta', 'falha'] as const;

export const TabelaSchema = z.object({
  colunas: z.array(z.string().min(1)).min(1),
  linhas: z.array(z.array(z.string())),
});

export const EntidadeSchema = z.object({
  id: Id,
  nome: z.string().min(1),
  tipo: z.enum(TIPOS_ENTIDADE),
  x: z.number().min(0).max(640),
  y: z.number().min(0).max(300),
  /** Estado inicial mostrado no inspector (chave → valor). */
  estado: Campos.default({}),
  /** Tabela exibida abaixo da topologia (dados fictícios). */
  tabela: TabelaSchema.optional(),
  nomeTabela: z.string().optional(),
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

export const ConsultaSchema = z.object({
  sql: z.string().min(1),
  /** Trecho do SQL que está em execução nesta cena (precisa existir em `sql`). */
  parte: z.string().optional(),
});

export const ResultadoSchema = TabelaSchema.extend({ titulo: z.string().min(1) });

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
  consulta: ConsultaSchema.optional(),
  /** Linhas em jogo nesta cena: entidade (com tabela) → índices das linhas. */
  destaques: z.record(Id, z.array(z.number().int().min(0))).default({}),
  /** Tabela intermediária ou final produzida nesta etapa. */
  resultado: ResultadoSchema.optional(),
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
  for (const e of sim.entidades)
    for (const l of e.tabela?.linhas ?? [])
      if (l.length !== e.tabela?.colunas.length)
        throw new Error(`entidade ${e.id}: linha da tabela com número errado de colunas`);
  for (const cena of sim.cenas) {
    for (const f of cena.foco)
      if (!ents.includes(f)) throw new Error(`cena ${cena.id}: foco "${f}" não existe`);
    for (const e of cena.eventos)
      if (!cons.includes(e.conexao))
        throw new Error(`cena ${cena.id}: conexão "${e.conexao}" não existe`);
    if (cena.consulta?.parte && !cena.consulta.sql.includes(cena.consulta.parte))
      throw new Error(`cena ${cena.id}: trecho destacado não existe no SQL`);
    for (const [id, linhas] of Object.entries(cena.destaques)) {
      const t = sim.entidades.find((e) => e.id === id)?.tabela;
      if (!t) throw new Error(`cena ${cena.id}: "${id}" não tem tabela para destacar`);
      for (const n of linhas)
        if (n >= t.linhas.length)
          throw new Error(`cena ${cena.id}: linha ${n} fora da tabela de "${id}"`);
    }
    for (const l of cena.resultado?.linhas ?? [])
      if (l.length !== cena.resultado?.colunas.length)
        throw new Error(`cena ${cena.id}: linha do resultado com número errado de colunas`);
    for (const id of Object.keys(cena.mudancas))
      if (!ents.includes(id)) throw new Error(`cena ${cena.id}: mudança em "${id}" inexistente`);
  }
  return sim;
}
