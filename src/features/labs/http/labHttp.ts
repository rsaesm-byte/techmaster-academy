import type { Produto, SnapHttp } from './httpModelo';
import { SERVIDOR_INICIAL } from './httpModelo';

export const REQUISICAO_INICIAL =
  'GET /produtos/7 HTTP/1.1\nHost: api.loja.test\nAccept: application/json';

export const PREVISAO_HTTP = 'Qual será o código de status da resposta (um número)?';

export const esperadoHttp = (s: SnapHttp[]): string =>
  String((s[s.length - 1] as SnapHttp).resposta?.status ?? '');

export const META_HTTP =
  'Cadastre um produto novo: envie um POST em /produtos com um JSON contendo nome e preco e receba 201 Created. Depois confira com um GET que ele aparece na lista.';

export const DICAS_HTTP = [
  'Conceito: POST cria um recurso. O servidor precisa saber o formato do corpo (Content-Type) e receber dados válidos.',
  'Direção: use POST /produtos, o cabeçalho Content-Type: application/json, uma linha em branco e o JSON no corpo.',
  'Exemplo parcial: {"nome": "Lápis", "preco": 2}. Se vier 4xx, leia a explicação do servidor.',
];

/** Desafio validado pelo estado do servidor depois da execução, não pelo texto digitado. */
export function verificarHttp(
  snaps: SnapHttp[],
  servidorAntes: Produto[],
  servidorDepois: Produto[],
): { ok: boolean; feedback: string } {
  const r = (snaps[snaps.length - 1] as SnapHttp).resposta;
  if (!r) return { ok: false, feedback: 'Execute uma requisição primeiro.' };
  if (r.status !== 201)
    return {
      ok: false,
      feedback: `O servidor respondeu ${r.status} ${r.texto}; o objetivo é 201 Created com um POST válido em /produtos.`,
    };
  if (servidorDepois.length !== servidorAntes.length + 1)
    return { ok: false, feedback: 'Nenhum produto novo apareceu no servidor.' };
  return {
    ok: true,
    feedback:
      'Correto: o POST criou o produto e o servidor respondeu 201 Created com o endereço novo no cabeçalho Location. Agora um GET /produtos mostra a lista com ele.',
  };
}

export { SERVIDOR_INICIAL };
