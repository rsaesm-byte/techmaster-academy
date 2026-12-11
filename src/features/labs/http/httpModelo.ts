/**
 * Simulação didática de uma conversa HTTP (não faz rede de verdade).
 * O "servidor" é uma API fictícia de produtos que vive só na memória.
 */

export interface Produto {
  id: number;
  nome: string;
  preco: number;
}

export const TOKEN_ADMIN = 'segredo123';

export const SERVIDOR_INICIAL: Produto[] = [
  { id: 1, nome: 'Caneta', preco: 3 },
  { id: 2, nome: 'Caderno', preco: 12 },
];

export interface Requisicao {
  metodo: string;
  caminho: string;
  versao: string;
  cabecalhos: { nome: string; valor: string }[];
  corpo: string;
}

export interface Resposta {
  status: number;
  texto: string;
  cabecalhos: { nome: string; valor: string }[];
  corpo: string;
}

export type Fase = 'inicio' | 'cliente' | 'rede' | 'servidor' | 'resposta';

export interface SnapHttp {
  passo: number;
  fase: Fase;
  explicacao: string;
  requisicao: Requisicao | null;
  resposta: Resposta | null;
  /** Estado do servidor naquele momento. */
  produtos: Produto[];
}

export interface ErroHttp {
  linha: number;
  mensagem: string;
  tipo: 'sintaxe' | 'limite';
}

export type ResultadoHttp =
  | { ok: true; snapshots: SnapHttp[]; servidorDepois: Produto[] }
  | { ok: false; erro: ErroHttp; snapshots: SnapHttp[]; servidorDepois: Produto[] };

const METODOS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

const TEXTOS: Record<number, string> = {
  200: 'OK',
  201: 'Created',
  204: 'No Content',
  400: 'Bad Request',
  401: 'Unauthorized',
  404: 'Not Found',
  405: 'Method Not Allowed',
  415: 'Unsupported Media Type',
  422: 'Unprocessable Entity',
};

export const classeStatus = (s: number): string =>
  s >= 500
    ? '5xx: erro no servidor'
    : s >= 400
      ? '4xx: problema no pedido do cliente'
      : s >= 300
        ? '3xx: redirecionamento'
        : '2xx: sucesso';

export function lerRequisicao(texto: string): Requisicao {
  const linhas = texto.replace(/\r/g, '').split('\n');
  let i = 0;
  while (i < linhas.length && (linhas[i] as string).trim() === '') i++;
  if (i >= linhas.length) {
    throw Object.assign(
      new Error('Escreva a requisição: a primeira linha é MÉTODO /caminho HTTP/1.1.'),
      {
        linha: 1,
        tipo: 'sintaxe',
      },
    );
  }
  const primeira = (linhas[i] as string).trim();
  const m = /^(\S+)\s+(\S+)\s+(HTTP\/\d(?:\.\d)?)$/.exec(primeira);
  if (!m) {
    throw Object.assign(
      new Error(
        'A primeira linha precisa ser: MÉTODO /caminho HTTP/1.1 (por exemplo GET /produtos HTTP/1.1).',
      ),
      { linha: i + 1, tipo: 'sintaxe' },
    );
  }
  const [, metodo, caminho, versao] = m as unknown as [string, string, string, string];
  if (!METODOS.includes(metodo)) {
    throw Object.assign(
      new Error(`Método "${metodo}" desconhecido. Use maiúsculas: ${METODOS.join(', ')}.`),
      { linha: i + 1, tipo: 'sintaxe' },
    );
  }
  if (!caminho.startsWith('/')) {
    throw Object.assign(new Error('O caminho precisa começar com / (por exemplo /produtos).'), {
      linha: i + 1,
      tipo: 'sintaxe',
    });
  }
  const cabecalhos: Requisicao['cabecalhos'] = [];
  i++;
  for (; i < linhas.length; i++) {
    const l = linhas[i] as string;
    if (l.trim() === '') {
      i++;
      break;
    }
    const h = /^([A-Za-z][A-Za-z0-9-]*):\s*(.*)$/.exec(l.trim());
    if (!h) {
      throw Object.assign(
        new Error('Cabeçalho inválido: use Nome: valor (por exemplo Host: api.loja.test).'),
        {
          linha: i + 1,
          tipo: 'sintaxe',
        },
      );
    }
    cabecalhos.push({ nome: h[1] as string, valor: h[2] as string });
  }
  const corpo = linhas.slice(i).join('\n').trim();
  return { metodo, caminho, versao, cabecalhos, corpo };
}

const cab = (r: Requisicao, nome: string) =>
  r.cabecalhos.find((h) => h.nome.toLowerCase() === nome.toLowerCase())?.valor;

const json = (v: unknown) => JSON.stringify(v);

function resp(
  status: number,
  corpo: string,
  extra: { nome: string; valor: string }[] = [],
): Resposta {
  const cabecalhos = [...extra];
  if (corpo) cabecalhos.unshift({ nome: 'Content-Type', valor: 'application/json' });
  return { status, texto: TEXTOS[status] ?? '', cabecalhos, corpo };
}

interface Decisao {
  resposta: Resposta;
  produtos: Produto[];
  passos: string[];
}

/** Lógica do servidor: devolve a resposta, o novo estado e os passos de raciocínio. */
export function servir(req: Requisicao, produtos: Produto[]): Decisao {
  const passos: string[] = [];
  const falhar = (r: Resposta, motivo: string): Decisao => ({
    resposta: r,
    produtos,
    passos: [...passos, motivo],
  });
  if (!cab(req, 'Host'))
    return falhar(
      resp(400, json({ erro: 'Falta o cabeçalho Host' })),
      'Sem o cabeçalho Host o servidor não sabe qual site foi pedido: 400 Bad Request.',
    );
  passos.push(`Rota: ${req.metodo} ${req.caminho}`);
  const [caminho = '', consulta = ''] = req.caminho.split('?') as [string, string?];
  const partes = caminho.split('/').filter(Boolean);
  if (partes[0] !== 'produtos' || partes.length > 2) {
    return falhar(
      resp(404, json({ erro: 'Recurso não encontrado' })),
      `Nenhuma rota combina com ${caminho}: o servidor só conhece /produtos e /produtos/{id}. 404 Not Found.`,
    );
  }
  void consulta;
  const idTxt = partes[1];
  if (idTxt === undefined) {
    if (req.metodo === 'GET' || req.metodo === 'HEAD') {
      passos.push('GET /produtos: lista todos os produtos.');
      return {
        resposta: resp(200, req.metodo === 'HEAD' ? '' : json(produtos)),
        produtos,
        passos,
      };
    }
    if (req.metodo === 'POST') {
      const tipo = cab(req, 'Content-Type');
      if (!tipo || !tipo.toLowerCase().includes('application/json'))
        return falhar(
          resp(415, json({ erro: 'Envie Content-Type: application/json' })),
          'POST precisa dizer o formato do corpo. Sem Content-Type: application/json o servidor recusa: 415 Unsupported Media Type.',
        );
      let dado: unknown;
      try {
        dado = JSON.parse(req.corpo);
      } catch {
        return falhar(
          resp(400, json({ erro: 'JSON inválido' })),
          'O corpo não é um JSON válido (confira aspas e vírgulas): 400 Bad Request.',
        );
      }
      const d = dado as { nome?: unknown; preco?: unknown } | null;
      if (!d || typeof d.nome !== 'string' || d.nome.trim() === '' || typeof d.preco !== 'number')
        return falhar(
          resp(422, json({ erro: 'Informe nome (texto) e preco (número)' })),
          'O JSON está bem formado, mas faltam campos: nome (texto) e preco (número). 422 Unprocessable Entity.',
        );
      const novo: Produto = {
        id: Math.max(0, ...produtos.map((p) => p.id)) + 1,
        nome: d.nome.trim(),
        preco: d.preco,
      };
      passos.push(
        `Dados válidos: cria o produto #${novo.id} e responde 201 Created com o endereço novo em Location.`,
      );
      return {
        resposta: resp(201, json(novo), [{ nome: 'Location', valor: `/produtos/${novo.id}` }]),
        produtos: [...produtos, novo],
        passos,
      };
    }
    return falhar(
      resp(405, json({ erro: 'Método não permitido' }), [{ nome: 'Allow', valor: 'GET, POST' }]),
      `/produtos aceita GET e POST, não ${req.metodo}. 405 Method Not Allowed (o cabeçalho Allow diz quais valem).`,
    );
  }
  const id = Number(idTxt);
  if (!Number.isInteger(id))
    return falhar(
      resp(400, json({ erro: 'id inválido' })),
      `"${idTxt}" não é um número inteiro: 400 Bad Request.`,
    );
  const achado = produtos.find((p) => p.id === id);
  if (req.metodo === 'GET' || req.metodo === 'HEAD') {
    if (!achado)
      return falhar(
        resp(404, json({ erro: 'Produto não existe' })),
        `Procurou o produto ${id} e não achou: 404 Not Found.`,
      );
    passos.push(`Achou o produto ${id}.`);
    return {
      resposta: resp(200, req.metodo === 'HEAD' ? '' : json(achado)),
      produtos,
      passos,
    };
  }
  if (req.metodo === 'DELETE') {
    const auth = cab(req, 'Authorization');
    if (!auth)
      return falhar(
        resp(401, json({ erro: 'Autenticação necessária' }), [
          { nome: 'WWW-Authenticate', valor: 'Bearer' },
        ]),
        'Apagar exige identificação. Sem cabeçalho Authorization o servidor responde 401 Unauthorized.',
      );
    if (auth !== `Bearer ${TOKEN_ADMIN}`)
      return falhar(
        resp(401, json({ erro: 'Token inválido' }), [
          { nome: 'WWW-Authenticate', valor: 'Bearer' },
        ]),
        'O token enviado não confere: 401 Unauthorized. O formato é Authorization: Bearer <token>.',
      );
    if (!achado)
      return falhar(
        resp(404, json({ erro: 'Produto não existe' })),
        `Token ok, mas o produto ${id} não existe: 404 Not Found.`,
      );
    passos.push(
      `Token válido: remove o produto ${id} e responde 204 No Content (sucesso, sem corpo).`,
    );
    return {
      resposta: resp(204, ''),
      produtos: produtos.filter((p) => p.id !== id),
      passos,
    };
  }
  return falhar(
    resp(405, json({ erro: 'Método não permitido' }), [{ nome: 'Allow', valor: 'GET, DELETE' }]),
    `/produtos/{id} aceita GET e DELETE, não ${req.metodo}. 405 Method Not Allowed.`,
  );
}

export function formatarResposta(r: Resposta): string {
  const cabs = r.cabecalhos.map((h) => `${h.nome}: ${h.valor}`).join('\n');
  return `HTTP/1.1 ${r.status} ${r.texto}${cabs ? `\n${cabs}` : ''}${r.corpo ? `\n\n${r.corpo}` : ''}`;
}

export function executarHttp(texto: string, servidor: Produto[]): ResultadoHttp {
  const base: SnapHttp = {
    passo: 0,
    fase: 'inicio',
    explicacao: 'Escreva a requisição e avance para ver cliente, rede e servidor conversando.',
    requisicao: null,
    resposta: null,
    produtos: servidor,
  };
  const snaps: SnapHttp[] = [base];
  let req: Requisicao;
  try {
    req = lerRequisicao(texto);
  } catch (e) {
    const x = e as { message: string; linha: number; tipo: 'sintaxe' | 'limite' };
    return {
      ok: false,
      erro: { linha: x.linha, mensagem: x.message, tipo: x.tipo },
      snapshots: snaps,
      servidorDepois: servidor,
    };
  }
  const push = (fase: Fase, explicacao: string, resposta: Resposta | null, produtos: Produto[]) =>
    snaps.push({ passo: snaps.length, fase, explicacao, requisicao: req, resposta, produtos });
  push(
    'cliente',
    `O cliente monta a mensagem: linha de requisição (${req.metodo} ${req.caminho}), ${req.cabecalhos.length} cabeçalho(s)${req.corpo ? ' e um corpo' : ' e nenhum corpo'}. O método diz o que fazer; o caminho, em qual recurso.`,
    null,
    servidor,
  );
  push(
    'rede',
    'A mensagem viaja pela rede até o servidor (antes disso o navegador já resolveu o nome por DNS e abriu a conexão TCP/TLS).',
    null,
    servidor,
  );
  const d = servir(req, servidor);
  push('servidor', `O servidor lê a requisição e decide. ${d.passos.join(' ')}`, null, servidor);
  push(
    'resposta',
    `O servidor responde ${d.resposta.status} ${d.resposta.texto} (${classeStatus(d.resposta.status)}). O primeiro dígito do status diz a categoria do resultado.`,
    d.resposta,
    d.produtos,
  );
  return { ok: true, snapshots: snaps, servidorDepois: d.produtos };
}
