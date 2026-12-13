import { lazy, Suspense, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { usePreferencias } from '@/app/preferencias';
import type { ItemCarrossel } from './NavCarrossel3D';
import { carrosselPermitido } from './permitido';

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
  if (!carrosselPermitido(prefs.reduzirMovimento)) return null;
  const ativo = itens.findIndex((i) => (i.fim ? pathname === i.para : pathname.startsWith(i.para)));
  return (
    <div className="relative border-b border-border bg-surface" data-nav3d>
      <div className="tm-nav3d-vinheta" aria-hidden="true" />
      <Suspense fallback={<div className="h-20 sm:h-28" />}>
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
