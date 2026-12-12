import { describe, expect, it } from 'vitest';
import {
  CODIGO_INICIAL_HEAP,
  CODIGO_INICIAL_PTR,
  CODIGO_INICIAL_RAII,
  executarPonteiros,
} from './ponteiros/ponteirosModelo';
import { EMAILS } from './phishing/phishingModelo';
import { analisarVazamento } from './hash/hashModelo';
import { CODIGO_INICIAL_AD, executarAd } from './ad/adModelo';
import { lerAlvo, lerVetor } from './buscalinear/buscaModelo';
import { dividir } from './subredes/subredesModelo';
import { tentarLogin } from './injecao/injecaoModelo';
import { executarGit } from './git/gitModelo';
import { CODIGO_INICIAL_GIT } from './git/labGit';
import { executarEstruturas } from './estruturas/estruturasModelo';
import { executarLoop } from './eventloop/loopModelo';
import { EXEMPLOS } from './exemplos';
import { executarHttp, SERVIDOR_INICIAL } from './http/httpModelo';
import { executar } from './motor/javaModelo';
import { LAB_ARRAYS } from './motor/labArrays';
import { LAB_CONDICIONAIS } from './motor/labCondicionais';
import { LAB_EXCECOES } from './motor/labExcecoes';
import { LAB_GC } from './motor/labGC';
import { LAB_HERANCA } from './motor/labHeranca';
import { LAB_INTERFACES } from './motor/labInterfaces';
import { LAB_METODOS, LAB_RECURSAO } from './motor/labMetodos';
import { LAB_OBJETOS } from './motor/labObjetos';
import { LAB_REPETICOES } from './motor/labRepeticoes';
import { LAB_VARIAVEIS } from './motor/labVariaveis';

const LABS = {
  variaveis: LAB_VARIAVEIS,
  condicionais: LAB_CONDICIONAIS,
  repeticoes: LAB_REPETICOES,
  objetos: LAB_OBJETOS,
  arrays: LAB_ARRAYS,
  metodos: LAB_METODOS,
  recursao: LAB_RECURSAO,
  excecoes: LAB_EXCECOES,
  heranca: LAB_HERANCA,
  interfaces: LAB_INTERFACES,
  gc: LAB_GC,
} as const;

describe('exemplos dos laboratórios', () => {
  for (const [id, lista] of Object.entries(EXEMPLOS)) {
    describe(id, () => {
      it('tem exemplos com nomes únicos', () => {
        expect(lista.length).toBeGreaterThanOrEqual(2);
        expect(new Set(lista.map((e) => e.nome)).size).toBe(lista.length);
      });
      for (const ex of lista) {
        it(`"${ex.nome}" executa sem erro`, () => {
          let r: { ok: boolean; erro?: { mensagem: string } };
          if (id === 'eventloop') r = executarLoop(ex.codigo);
          else if (id === 'http') r = executarHttp(ex.codigo, SERVIDOR_INICIAL);
          else if (id === 'ponteiros' || id === 'heapcpp' || id === 'raii') {
            const res = executarPonteiros(ex.codigo);
            r = ex.nome.startsWith('Erro:') ? { ok: !res.ok } : res;
          } else if (id === 'phishing') {
            expect(EMAILS.some((e) => e.id === ex.codigo)).toBe(true);
            r = { ok: true };
          } else if (id === 'buscalinear') {
            const [vt = '', at = ''] = ex.codigo.split('\n');
            const v = lerVetor(vt);
            expect(v.ok && lerAlvo(at) !== null).toBe(!ex.nome.startsWith('Erro:'));
            r = { ok: true };
          } else if (id === 'ad') {
            r = executarAd(ex.codigo);
            expect(r.ok).toBe(!ex.nome.startsWith('Erro:'));
            r = { ok: true };
          } else if (id === 'subredes') {
            const [rd = '', p = ''] = ex.codigo.split('\n');
            expect(dividir(rd, Number(p)).ok).toBe(!ex.nome.startsWith('Erro:'));
            r = { ok: true };
          } else if (id === 'hash') {
            const [s = '', sal = ''] = ex.codigo.split('\n');
            analisarVazamento(s, sal === 'sal');
            r = { ok: true };
          } else if (id === 'injecao') {
            const [u = '', s = ''] = ex.codigo.split('\n');
            tentarLogin(u, s, 'concatenado');
            r = { ok: true };
          } else if (id === 'git') r = executarGit(ex.codigo);
          else if (id === 'estruturas') r = executarEstruturas(ex.codigo);
          else {
            const lab = LABS[id as keyof typeof LABS];
            r = (lab.motor ?? executar)(ex.codigo);
          }
          expect(r.ok, r.erro?.mensagem).toBe(true);
        });
      }
    });
  }
  it('o primeiro exemplo é o código inicial de cada laboratório de Java', () => {
    for (const [id, lab] of Object.entries(LABS)) {
      expect(EXEMPLOS[id]![0]!.codigo, id).toBe(lab.codigoInicial);
    }
  });
});

it('o primeiro exemplo de Git é o código inicial', () => {
  expect(EXEMPLOS.git![0]!.codigo).toBe(CODIGO_INICIAL_GIT);
});

it('o primeiro exemplo de ponteiros é o código inicial', () => {
  expect(EXEMPLOS.ponteiros![0]!.codigo).toBe(CODIGO_INICIAL_PTR);
});

it('o primeiro exemplo de heap é o código inicial', () => {
  expect(EXEMPLOS.heapcpp![0]!.codigo).toBe(CODIGO_INICIAL_HEAP);
});

it('o primeiro exemplo de RAII é o código inicial', () => {
  expect(EXEMPLOS.raii![0]!.codigo).toBe(CODIGO_INICIAL_RAII);
});

it('o primeiro exemplo do AD é o código inicial', () => {
  expect(EXEMPLOS.ad![0]!.codigo).toBe(CODIGO_INICIAL_AD);
});
