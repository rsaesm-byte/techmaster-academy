/**
 * Laboratórios de CSS (Prompt Master v2, labs 05 e 06): o aluno mexe em controles,
 * o CSS é gerado a partir do estado e a prévia roda na iframe isolada.
 * Os desafios são validados pelo ESTADO dos controles, nunca por texto digitado.
 */

export type Estado = Record<string, number | string>;

export type Controle =
  | {
      tipo: 'faixa';
      id: string;
      rotulo: string;
      min: number;
      max: number;
      passo: number;
      unidade: string;
      inicial: number;
    }
  | { tipo: 'opcoes'; id: string; rotulo: string; opcoes: string[]; inicial: string };

export interface LabCssDef {
  id: 'boxmodel' | 'flexbox' | 'grid';
  titulo: string;
  texto: string;
  objetivos: string[];
  controles: Controle[];
  gerar: (v: Estado) => { css: string; html: string; regras: string };
  previsao?: { pergunta: string; esperado: (v: Estado) => string };
  resumo?: (v: Estado) => string;
  desafio: {
    id: string;
    meta: string;
    dicas: [string, string, string];
    verificar: (v: Estado) => { ok: boolean; feedback: string };
  };
}

const n = (v: Estado, k: string) => Number(v[k]);

// ------------------------------------------------------------ Box model
export function medidasCaixa(v: Estado) {
  const w = n(v, 'largura');
  const h = n(v, 'altura');
  const p = n(v, 'padding');
  const b = n(v, 'borda');
  const m = n(v, 'margem');
  const bb = v.boxSizing === 'border-box';
  const conteudoW = bb ? Math.max(0, w - 2 * p - 2 * b) : w;
  const conteudoH = bb ? Math.max(0, h - 2 * p - 2 * b) : h;
  const totalW = bb ? Math.max(w, 2 * p + 2 * b) : w + 2 * p + 2 * b;
  const totalH = bb ? Math.max(h, 2 * p + 2 * b) : h + 2 * p + 2 * b;
  return {
    conteudoW,
    conteudoH,
    totalW,
    totalH,
    ocupadoW: totalW + 2 * m,
    ocupadoH: totalH + 2 * m,
  };
}

export const LAB_BOXMODEL: LabCssDef = {
  id: 'boxmodel',
  titulo: 'Box model: conteúdo, padding, borda e margem',
  texto: 'Toda caixa em CSS é feita de quatro camadas. Mexa nelas e veja o tamanho real mudar.',
  objetivos: [
    'Nomear as quatro camadas: conteúdo, padding, borda e margem.',
    'Calcular a largura total de uma caixa com content-box e com border-box.',
    'Saber que a margem fica fora da caixa e não faz parte do tamanho dela.',
  ],
  controles: [
    {
      tipo: 'faixa',
      id: 'largura',
      rotulo: 'width',
      min: 40,
      max: 300,
      passo: 10,
      unidade: 'px',
      inicial: 200,
    },
    {
      tipo: 'faixa',
      id: 'altura',
      rotulo: 'height',
      min: 30,
      max: 140,
      passo: 10,
      unidade: 'px',
      inicial: 80,
    },
    {
      tipo: 'faixa',
      id: 'padding',
      rotulo: 'padding',
      min: 0,
      max: 40,
      passo: 5,
      unidade: 'px',
      inicial: 20,
    },
    {
      tipo: 'faixa',
      id: 'borda',
      rotulo: 'border',
      min: 0,
      max: 20,
      passo: 1,
      unidade: 'px',
      inicial: 5,
    },
    {
      tipo: 'faixa',
      id: 'margem',
      rotulo: 'margin',
      min: 0,
      max: 40,
      passo: 5,
      unidade: 'px',
      inicial: 20,
    },
    {
      tipo: 'opcoes',
      id: 'boxSizing',
      rotulo: 'box-sizing',
      opcoes: ['content-box', 'border-box'],
      inicial: 'content-box',
    },
  ],
  gerar: (v) => {
    const regras = `.caixa {\n  width: ${v.largura}px;\n  height: ${v.altura}px;\n  padding: ${v.padding}px;\n  border: ${v.borda}px solid #1d4ed8;\n  margin: ${v.margem}px;\n  box-sizing: ${v.boxSizing};\n}`;
    return {
      regras,
      css: `body{font:14px system-ui;margin:12px;background:#fff}.mundo{display:inline-block;background:repeating-linear-gradient(45deg,#fed7aa,#fed7aa 6px,#ffedd5 6px,#ffedd5 12px)}.caixa{background:#bfdbfe;}.conteudo{background:#fde68a;width:100%;height:100%;display:grid;place-items:center;overflow:hidden;font-size:12px}${regras}`,
      html: '<div class="mundo"><div class="caixa"><div class="conteudo">conteúdo</div></div></div>',
    };
  },
  previsao: {
    pergunta:
      'Antes de mexer: qual é a largura TOTAL da caixa em px (conteúdo + padding + borda, sem a margem)?',
    esperado: (v) => String(medidasCaixa(v).totalW),
  },
  resumo: (v) => {
    const m = medidasCaixa(v);
    return v.boxSizing === 'border-box'
      ? `border-box: o width (${v.largura}px) já inclui padding e borda. Largura total = ${m.totalW}px; sobra ${m.conteudoW}px para o conteúdo.`
      : `content-box: width é só o conteúdo. Largura total = ${v.largura} + 2×${v.padding} + 2×${v.borda} = ${m.totalW}px.`;
  },
  desafio: {
    id: 'css-boxmodel-300',
    meta: 'Com padding 20px e borda 5px, faça a caixa ter exatamente 300px de largura total (sem contar a margem).',
    dicas: [
      'Conceito: a largura total soma conteúdo + padding dos dois lados + borda dos dois lados (no content-box).',
      'Direção: padding 20 e borda 5 gastam 2×20 + 2×5 = 50px. O resto da largura é do conteúdo.',
      'Exemplo parcial: 300 − 50 = ___ para o width (content-box). No border-box, o width já é o total.',
    ],
    verificar: (v) => {
      if (n(v, 'padding') !== 20 || n(v, 'borda') !== 5) {
        return { ok: false, feedback: 'Mantenha padding em 20px e borda em 5px.' };
      }
      const t = medidasCaixa(v).totalW;
      if (t !== 300) {
        return {
          ok: false,
          feedback: `A largura total está em ${t}px; a meta é 300px. ${v.boxSizing === 'border-box' ? 'No border-box o width já é o total.' : 'No content-box, some 50px ao width.'}`,
        };
      }
      return {
        ok: true,
        feedback:
          'Correto: largura total 300px. Funciona em content-box (width 250) e em border-box (width 300).',
      };
    },
  },
};

// ------------------------------------------------------------ Flexbox
const itensHtml = (qtd: number, cls: string) =>
  Array.from({ length: qtd }, (_, i) => `<div class="${cls}">${i + 1}</div>`).join('');

export const LAB_FLEXBOX: LabCssDef = {
  id: 'flexbox',
  titulo: 'Flexbox: alinhando em uma dimensão',
  texto:
    'Um container flex organiza os filhos numa linha (ou coluna). Duas propriedades mandam: justify-content (eixo principal) e align-items (eixo cruzado).',
  objetivos: [
    'Saber que justify-content age no eixo principal e align-items no eixo cruzado.',
    'Ver que flex-direction troca quais são os eixos.',
    'Centralizar itens horizontal e verticalmente.',
  ],
  controles: [
    {
      tipo: 'opcoes',
      id: 'direcao',
      rotulo: 'flex-direction',
      opcoes: ['row', 'column'],
      inicial: 'row',
    },
    {
      tipo: 'opcoes',
      id: 'justificar',
      rotulo: 'justify-content',
      opcoes: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
      inicial: 'flex-start',
    },
    {
      tipo: 'opcoes',
      id: 'alinhar',
      rotulo: 'align-items',
      opcoes: ['stretch', 'flex-start', 'center', 'flex-end'],
      inicial: 'stretch',
    },
    {
      tipo: 'opcoes',
      id: 'quebra',
      rotulo: 'flex-wrap',
      opcoes: ['nowrap', 'wrap'],
      inicial: 'nowrap',
    },
    {
      tipo: 'faixa',
      id: 'gap',
      rotulo: 'gap',
      min: 0,
      max: 40,
      passo: 4,
      unidade: 'px',
      inicial: 8,
    },
    {
      tipo: 'faixa',
      id: 'itens',
      rotulo: 'itens',
      min: 1,
      max: 8,
      passo: 1,
      unidade: '',
      inicial: 3,
    },
  ],
  gerar: (v) => {
    const regras = `.container {\n  display: flex;\n  flex-direction: ${v.direcao};\n  justify-content: ${v.justificar};\n  align-items: ${v.alinhar};\n  flex-wrap: ${v.quebra};\n  gap: ${v.gap}px;\n}`;
    return {
      regras,
      css: `body{font:14px system-ui;margin:12px;background:#fff}.container{width:300px;height:180px;background:#eff6ff;border:2px dashed #3b82f6;box-sizing:border-box;padding:6px}.item{background:#2563eb;color:#fff;min-width:44px;min-height:36px;display:grid;place-items:center;font-weight:700;border-radius:6px}${regras}`,
      html: `<div class="container">${itensHtml(n(v, 'itens'), 'item')}</div>`,
    };
  },
  desafio: {
    id: 'css-flex-centro',
    meta: 'Centralize os itens no meio exato do container, na horizontal e na vertical.',
    dicas: [
      'Conceito: justify-content alinha no eixo principal; align-items, no eixo cruzado. Em row, o principal é o horizontal.',
      'Direção: para centralizar nos dois eixos, as duas propriedades precisam estar com o mesmo valor.',
      'Exemplo parcial: justify-content: ___; align-items: ___; (o valor que significa "meio").',
    ],
    verificar: (v) =>
      v.justificar === 'center' && v.alinhar === 'center'
        ? {
            ok: true,
            feedback:
              'Correto: justify-content: center + align-items: center centralizam nos dois eixos, em row ou column.',
          }
        : {
            ok: false,
            feedback: `Ainda não: justify-content está em ${v.justificar} e align-items em ${v.alinhar}. Os dois precisam ser center.`,
          },
  },
};

// ------------------------------------------------------------ Grid
export const LAB_GRID: LabCssDef = {
  id: 'grid',
  titulo: 'Grid: linhas e colunas ao mesmo tempo',
  texto:
    'O grid divide o container em colunas e linhas. Você define as colunas; as linhas aparecem conforme os itens chegam.',
  objetivos: [
    'Criar colunas com grid-template-columns: repeat(n, 1fr).',
    'Perceber que as linhas são criadas automaticamente.',
    'Usar gap para o espaçamento entre células.',
  ],
  controles: [
    {
      tipo: 'faixa',
      id: 'colunas',
      rotulo: 'colunas',
      min: 1,
      max: 5,
      passo: 1,
      unidade: '',
      inicial: 2,
    },
    {
      tipo: 'faixa',
      id: 'itens',
      rotulo: 'itens',
      min: 1,
      max: 9,
      passo: 1,
      unidade: '',
      inicial: 4,
    },
    {
      tipo: 'faixa',
      id: 'gap',
      rotulo: 'gap',
      min: 0,
      max: 30,
      passo: 2,
      unidade: 'px',
      inicial: 6,
    },
    {
      tipo: 'opcoes',
      id: 'alinharItens',
      rotulo: 'justify-items',
      opcoes: ['stretch', 'start', 'center', 'end'],
      inicial: 'stretch',
    },
  ],
  gerar: (v) => {
    const regras = `.grade {\n  display: grid;\n  grid-template-columns: repeat(${v.colunas}, 1fr);\n  gap: ${v.gap}px;\n  justify-items: ${v.alinharItens};\n}`;
    return {
      regras,
      css: `body{font:14px system-ui;margin:12px;background:#fff}.grade{width:320px;background:#f0fdf4;border:2px dashed #16a34a;box-sizing:border-box;padding:6px}.cel{background:#16a34a;color:#fff;min-height:36px;min-width:30px;display:grid;place-items:center;font-weight:700;border-radius:6px}${regras}`,
      html: `<div class="grade">${itensHtml(n(v, 'itens'), 'cel')}</div>`,
    };
  },
  resumo: (v) => {
    const linhas = Math.ceil(n(v, 'itens') / n(v, 'colunas'));
    return `${v.itens} itens em ${v.colunas} coluna(s) formam ${linhas} linha(s) (linhas = itens ÷ colunas, arredondando para cima).`;
  },
  previsao: {
    pergunta: 'Quantas LINHAS a grade vai ter com a configuração atual?',
    esperado: (v) => String(Math.ceil(n(v, 'itens') / n(v, 'colunas'))),
  },
  desafio: {
    id: 'css-grid-3x2',
    meta: 'Monte uma grade de 3 colunas com 6 itens (duas linhas) e gap de 12px.',
    dicas: [
      'Conceito: você escolhe quantas colunas; as linhas nascem sozinhas até caberem todos os itens.',
      'Direção: 6 itens divididos em 3 colunas dão 2 linhas. Ajuste colunas, itens e gap.',
      'Exemplo parcial: grid-template-columns: repeat(___, 1fr); gap: ___px;',
    ],
    verificar: (v) => {
      const erros: string[] = [];
      if (n(v, 'colunas') !== 3) erros.push(`colunas está em ${v.colunas} (precisa ser 3)`);
      if (n(v, 'itens') !== 6) erros.push(`itens está em ${v.itens} (precisa ser 6)`);
      if (n(v, 'gap') !== 12) erros.push(`gap está em ${v.gap}px (precisa ser 12px)`);
      return erros.length
        ? { ok: false, feedback: `Quase: ${erros.join('; ')}.` }
        : { ok: true, feedback: 'Correto: 3 colunas × 2 linhas, com 12px entre as células.' };
    },
  },
};

export const LABS_CSS: Record<LabCssDef['id'], LabCssDef> = {
  boxmodel: LAB_BOXMODEL,
  flexbox: LAB_FLEXBOX,
  grid: LAB_GRID,
};

export function estadoInicial(lab: LabCssDef): Estado {
  return Object.fromEntries(lab.controles.map((c) => [c.id, c.inicial]));
}
