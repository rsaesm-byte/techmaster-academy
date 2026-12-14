import { lazy, Suspense, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { usePreferencias } from '@/app/preferencias';
import type { ItemCarrossel } from './NavCarrossel3D';
import { carrosselPermitido } from './permitido';
import { navegarComCubo } from './cubo';

const NavCarrossel3D = lazy(() => import('./NavCarrossel3D'));

interface ItemRota {
  rotulo: string;
  para: string;
  fim: boolean;
}

/** Carrossel 3D (WebGL) entre as abas do menu; o menu acessível continua sendo o <nav>. */
export function Nav3D({ itens }: { itens: readonly ItemRota[] }) {
  const { prefs } = usePreferencias();
  const { pathname } = useLocation();
  const navegar = useNavigate();
  const cartoes = useMemo<ItemCarrossel[]>(
    () => itens.map((i) => ({ chave: i.para, rotulo: i.rotulo })),
    [itens],
  );
  const raiz = useRef<HTMLDivElement>(null);
  // A faixa cresce sobre o conteúdo (sem empurrá-lo) enquanto o mouse ou o dedo está nela
  // e recolhe sozinha depois; ouvintes nativos para não misturar com os eventos do React.
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    let timer = 0;
    const abrir = () => {
      window.clearTimeout(timer);
      el.setAttribute('data-aberta', '1');
    };
    const fechar = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => el.removeAttribute('data-aberta'), ms);
    };
    const aoEntrar = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') abrir();
    };
    const aoSair = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') fechar(450);
    };
    const aoBaixar = () => abrir();
    const aoLevantar = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') fechar(2400);
    };
    el.addEventListener('pointerenter', aoEntrar);
    el.addEventListener('pointerleave', aoSair);
    el.addEventListener('pointerdown', aoBaixar);
    el.addEventListener('pointerup', aoLevantar);
    el.addEventListener('pointercancel', aoLevantar);
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener('pointerenter', aoEntrar);
      el.removeEventListener('pointerleave', aoSair);
      el.removeEventListener('pointerdown', aoBaixar);
      el.removeEventListener('pointerup', aoLevantar);
      el.removeEventListener('pointercancel', aoLevantar);
    };
  }, []);
  if (!carrosselPermitido(prefs.reduzirMovimento)) return null;
  const ativo = itens.findIndex((i) => (i.fim ? pathname === i.para : pathname.startsWith(i.para)));
  return (
    <div ref={raiz} className="tm-nav3d" data-nav3d>
      <div className="tm-nav3d-caixa">
        <div className="tm-nav3d-vinheta" aria-hidden="true" />
        <Suspense fallback={<div className="h-full" />}>
          <NavCarrossel3D
            itens={cartoes}
            ativo={ativo}
            aoEscolher={(i) => {
              const alvo = itens[i];
              if (alvo) navegarComCubo(navegar, alvo.para, i >= ativo ? 1 : -1);
            }}
          />
        </Suspense>
      </div>
    </div>
  );
}
