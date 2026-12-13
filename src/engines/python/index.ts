/**
 * Interpretador de um subconjunto de Python para corrigir desafios no navegador.
 * Não usa eval nem Function: o código vira funções JavaScript próprias, sem acesso à página.
 */
import type { CasoJs, ResultadoCaso, ResultadoJs } from '@/engines/sandbox/casos';
import { descrever, igual as igualJs } from '@/engines/sandbox/casos';
import { ErroSintaxe } from './lexer';
import { compilar } from './parser';
import {
  chamar,
  Conj,
  Dic,
  ErroPython,
  Escopo,
  Funcao,
  NAO_ACHADO,
  reiniciarExecucao,
  saida,
  type Valor,
} from './valores';

function paraPython(v: unknown): Valor {
  if (v === undefined) return null;
  if (Array.isArray(v)) return v.map(paraPython);
  if (v !== null && typeof v === 'object') {
    const d = new Dic();
    for (const [k, x] of Object.entries(v)) d.por(k, paraPython(x));
    return d;
  }
  return v;
}

function paraJs(v: Valor): unknown {
  if (v === undefined) return null;
  if (Array.isArray(v)) return v.map(paraJs);
  if (v instanceof Dic) {
    const o: Record<string, unknown> = {};
    for (const [k, x] of v.entradas.values()) o[String(k)] = paraJs(x);
    return o;
  }
  if (v instanceof Conj) return v.itens().map(paraJs);
  if (v instanceof Funcao || typeof v === 'function') return '<função>';
  return v;
}

function mensagem(e: unknown): string {
  if (e instanceof ErroSintaxe) return e.message;
  if (e instanceof ErroPython) return e.linha > 0 ? `${e.message} (linha ${e.linha})` : e.message;
  if (e instanceof RangeError)
    return 'RecursionError: recursão profunda demais; falta o caso-base?';
  return `Erro: ${(e as Error).message}`;
}

/** Roda o código Python do aluno e confere a função contra os casos de teste. */
export function executarCasosPython(codigo: string, funcao: string, casos: CasoJs[]): ResultadoJs {
  reiniciarExecucao();
  const global = new Escopo();
  try {
    compilar(codigo)(global);
  } catch (e) {
    return { erroGeral: mensagem(e), casos: [], logs: [...saida] };
  }
  const f = global.ler(funcao);
  if (f === NAO_ACHADO || !(f instanceof Funcao)) {
    return {
      erroGeral: `Não encontrei a função "${funcao}". Confira o nome e se começa com "def ${funcao}(".`,
      casos: [],
      logs: [...saida],
    };
  }
  const resultados = casos.map((c): ResultadoCaso => {
    try {
      const obtido = paraJs(chamar(f, c.argumentos.map(paraPython)));
      return { ...c, obtido, passou: igualJs(obtido, c.esperado) };
    } catch (e) {
      return { ...c, erro: mensagem(e), passou: false };
    }
  });
  return { casos: resultados, logs: [...saida] };
}

export { descrever };
