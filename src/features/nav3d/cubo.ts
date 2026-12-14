/**
 * Troca de aba como o "desktop cube" do Compiz/GNOME: a tela atual e a nova são duas faces de
 * um cubo que gira. Usa a View Transitions API (o navegador guarda a foto da tela antiga);
 * sem suporte, ou com movimento reduzido, a navegação é a de sempre.
 */
/** avancar/voltar: faces da esquerda e da direita; topo: face de cima; base: face de baixo. */
export type DirecaoCubo = 'avancar' | 'voltar' | 'topo' | 'base';

/** Configurações é a face de cima do cubo e "Onde parei" a de baixo; as demais abas giram de lado. */
export function direcaoEntre(de: string, para: string, ordem: readonly string[]): DirecaoCubo {
  if (para === '/configuracoes') return 'topo';
  if (para === '/onde-parei') return 'base';
  if (de === '/configuracoes') return 'base';
  if (de === '/onde-parei') return 'topo';
  return ordem.indexOf(para) >= ordem.indexOf(de) ? 'avancar' : 'voltar';
}

/** Última aba "do meio" visitada: é para onde a face de cima/baixo devolve. */
export const ultimaAba = { para: '/' };

type Navegar = (para: string) => void | Promise<void>;

let aguardando: (() => void) | null = null;

/** Chamado quando a rota mudou e a nova tela já foi desenhada. */
export function notificarRota(): void {
  aguardando?.();
  aguardando = null;
}

function movimentoReduzido(): boolean {
  return (
    document.documentElement.classList.contains('reduzir-movimento') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function navegarComCubo(navegar: Navegar, para: string, direcao: DirecaoCubo): void {
  const doc = document as Document & {
    startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void> };
  };
  if (!doc.startViewTransition || movimentoReduzido()) {
    void navegar(para);
    return;
  }
  const raiz = document.documentElement;
  raiz.dataset.cubo = direcao;
  const t = doc.startViewTransition(
    () =>
      new Promise<void>((resolver) => {
        const limite = window.setTimeout(resolver, 2500);
        aguardando = () => {
          window.clearTimeout(limite);
          // o React já aplicou a rota; durante esta fase o navegador não pinta (rAF travaria)
          // páginas carregadas sob demanda: espera sair a tela "Carregando…" (no máximo ~1 s)
          const inicio = performance.now();
          const olhar = () => {
            const txt = document.getElementById('conteudo')?.textContent ?? '';
            if (!/^\s*Carregando/.test(txt) || performance.now() - inicio > 1000) resolver();
            else window.setTimeout(olhar, 30);
          };
          olhar();
        };
        void navegar(para);
      }),
  );
  const limpar = () => {
    delete raiz.dataset.cubo;
  };
  void t.finished.then(limpar, limpar);
}
