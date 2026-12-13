import { lazy, Suspense, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { usePreferencias } from '@/app/preferencias';
import type { ItemCarrossel } from './NavCarrossel3D';

const NavCarrossel3D = lazy(() => import('./NavCarrossel3D'));

interface ItemRota {
  rotulo: string;
  para: string;
  fim: boolean;
}

/** A faixa 3D só aparece fora de automação (a não ser que o teste force) e sem "reduzir movimento". */
function permitido(reduzirPref: boolean): boolean {
  try {
    if (localStorage.getItem('tm-nav3d') === '1') return true;
  } catch {
    /* sem armazenamento */
  }
  if (reduzirPref) return false;
  if (navigator.webdriver) return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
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
  if (!permitido(prefs.reduzirMovimento)) return null;
  const ativo = itens.findIndex((i) => (i.fim ? pathname === i.para : pathname.startsWith(i.para)));
  return (
    <div className="hidden border-b border-border bg-surface sm:block" data-nav3d>
      <Suspense fallback={<div className="h-28" />}>
        <NavCarrossel3D
          itens={cartoes}
          ativo={ativo}
          aoEscolher={(i) => {
            const alvo = itens[i];
            if (alvo) void navegar(alvo.para);
          }}
        />
      </Suspense>
    </div>
  );
}
