import { describe, expect, it } from 'vitest';
import { executarHttp, SERVIDOR_INICIAL, TOKEN_ADMIN } from './httpModelo';
import { REQUISICAO_INICIAL, esperadoHttp, verificarHttp } from './labHttp';

const H = 'Host: api.loja.test';
const rodar = (txt: string, srv = SERVIDOR_INICIAL) => {
  const r = executarHttp(txt, srv);
  if (!r.ok) throw new Error(r.erro.mensagem);
  return r;
};
const status = (txt: string, srv = SERVIDOR_INICIAL) =>
  rodar(txt, srv).snapshots.at(-1)!.resposta!.status;

describe('servidor HTTP didático', () => {
  it('lab inicial dá 404', () => {
    expect(esperadoHttp(rodar(REQUISICAO_INICIAL).snapshots)).toBe('404');
  });
  it('GET lista e GET por id', () => {
    expect(status(`GET /produtos HTTP/1.1\n${H}`)).toBe(200);
    const r = rodar(`GET /produtos/2 HTTP/1.1\n${H}`).snapshots.at(-1)!.resposta!;
    expect(r.status).toBe(200);
    expect(JSON.parse(r.corpo).nome).toBe('Caderno');
  });
  it('sem Host é 400', () => {
    expect(status('GET /produtos HTTP/1.1')).toBe(400);
  });
  it('caminho desconhecido é 404 e id não numérico é 400', () => {
    expect(status(`GET /clientes HTTP/1.1\n${H}`)).toBe(404);
    expect(status(`GET /produtos/abc HTTP/1.1\n${H}`)).toBe(400);
  });
  it('POST cria com 201 e Location', () => {
    const r = rodar(
      `POST /produtos HTTP/1.1\n${H}\nContent-Type: application/json\n\n{"nome": "Lápis", "preco": 2}`,
    );
    const resp = r.snapshots.at(-1)!.resposta!;
    expect(resp.status).toBe(201);
    expect(resp.cabecalhos.find((h) => h.nome === 'Location')!.valor).toBe('/produtos/3');
    expect(r.servidorDepois).toHaveLength(3);
  });
  it.each([
    [`POST /produtos HTTP/1.1\n${H}\n\n{"nome":"x","preco":1}`, 415],
    [`POST /produtos HTTP/1.1\n${H}\nContent-Type: application/json\n\n{nome: x}`, 400],
    [`POST /produtos HTTP/1.1\n${H}\nContent-Type: application/json\n\n{"nome":"x"}`, 422],
    [`PUT /produtos HTTP/1.1\n${H}`, 405],
    [`POST /produtos/1 HTTP/1.1\n${H}`, 405],
  ])('erro %#', (txt, esperado) => {
    expect(status(txt)).toBe(esperado);
  });
  it('DELETE exige token', () => {
    expect(status(`DELETE /produtos/1 HTTP/1.1\n${H}`)).toBe(401);
    expect(status(`DELETE /produtos/1 HTTP/1.1\n${H}\nAuthorization: Bearer errado`)).toBe(401);
    expect(status(`DELETE /produtos/9 HTTP/1.1\n${H}\nAuthorization: Bearer ${TOKEN_ADMIN}`)).toBe(
      404,
    );
    const r = rodar(`DELETE /produtos/1 HTTP/1.1\n${H}\nAuthorization: Bearer ${TOKEN_ADMIN}`);
    expect(r.snapshots.at(-1)!.resposta!.status).toBe(204);
    expect(r.servidorDepois.map((p) => p.id)).toEqual([2]);
  });
  it('cabeçalhos são insensíveis a maiúsculas', () => {
    expect(
      status(
        `POST /produtos HTTP/1.1\nhost: x\ncontent-type: application/json\n\n{"nome":"a","preco":1}`,
      ),
    ).toBe(201);
  });
  it.each([
    ['', 'Escreva a requisição'],
    ['GET /produtos', 'primeira linha'],
    ['get /produtos HTTP/1.1', 'maiúsculas'],
    ['GET produtos HTTP/1.1', 'começar com /'],
    ['GET /produtos HTTP/1.1\nHost api', 'Cabeçalho inválido'],
  ])('erro de escrita %#', (txt, trecho) => {
    const r = executarHttp(txt, SERVIDOR_INICIAL);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain(trecho);
  });
  it('estado do servidor é preservado entre execuções e snapshots seguem as 4 fases', () => {
    const a = rodar(
      `POST /produtos HTTP/1.1\n${H}\nContent-Type: application/json\n\n{"nome":"a","preco":1}`,
    );
    expect(a.snapshots.map((s) => s.fase)).toEqual([
      'inicio',
      'cliente',
      'rede',
      'servidor',
      'resposta',
    ]);
    const b = rodar(`GET /produtos HTTP/1.1\n${H}`, a.servidorDepois);
    expect(JSON.parse(b.snapshots.at(-1)!.resposta!.corpo)).toHaveLength(3);
  });
});

describe('desafio do POST', () => {
  it('aceita 201 com produto novo e rejeita o resto', () => {
    const ok = rodar(
      `POST /produtos HTTP/1.1\n${H}\nContent-Type: application/json\n\n{"nome":"a","preco":1}`,
    );
    expect(verificarHttp(ok.snapshots, SERVIDOR_INICIAL, ok.servidorDepois).ok).toBe(true);
    const ruim = rodar(`GET /produtos HTTP/1.1\n${H}`);
    expect(verificarHttp(ruim.snapshots, SERVIDOR_INICIAL, ruim.servidorDepois).ok).toBe(false);
    const sem = rodar(`POST /produtos HTTP/1.1\n${H}\n\n{"nome":"a","preco":1}`);
    expect(verificarHttp(sem.snapshots, SERVIDOR_INICIAL, sem.servidorDepois).feedback).toContain(
      '415',
    );
  });
});
