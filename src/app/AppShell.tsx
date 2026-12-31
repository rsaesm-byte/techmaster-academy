import { BotaoAtualizar } from '@/app/BotaoAtualizar';
import { ControleTexto } from '@/app/ControleTexto';
import { useEffect, useState } from 'react';
import { AvisoAtualizacao } from '@/app/AvisoAtualizacao';
import { PuxarParaAtualizar } from '@/app/PuxarParaAtualizar';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { IndicadorSync } from '@/app/IndicadorSync';
import { useVersaoDados } from '@/sync/sincronizador';
import { usePreferencias } from '@/app/preferencias';
import { Logo } from '@/ui/Logo';
import { PadNavegacao } from '@/features/nav3d/PadNavegacao';
import { Spotlight } from '@/features/spotlight/Spotlight';
import { direcaoEntre, navegarComCubo, notificarRota, ultimaAba } from '@/features/nav3d/cubo';

const itens = [
  { para: '/', rotulo: 'Painel', fim: true, icone: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10' },
  {
    para: '/escolas',
    rotulo: 'Trilhas',
    fim: false,
    icone: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  },
  {
    para: '/onde-parei',
    rotulo: 'Onde parei',
    fim: false,
    icone: 'M5 3v18M5 4h11l-2 4 2 4H5',
  },
  {
    para: '/revisao',
    rotulo: 'Revisão',
    fim: false,
    icone: 'M3 12a9 9 0 0115-6.7L21 8M21 3v5h-5M21 12a9 9 0 01-15 6.7L3 16M3 21v-5h5',
  },
  {
    para: '/progresso',
    rotulo: 'Meu progresso',
    fim: false,
    icone: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  },
  {
    para: '/labs',
    rotulo: 'Laboratórios',
    fim: false,
    icone: 'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2.2h12.4a1.5 1.5 0 001.3-2.2L14 9V3M7.5 15h9',
  },
  {
    para: '/teoria',
    rotulo: 'Teoria',
    fim: false,
    icone: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM9 8h6M9 12h6',
  },
  {
    para: '/glossario',
    rotulo: 'Glossário',
    fim: false,
    icone: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM4 21V19M9 8h6',
  },
  {
    para: '/configuracoes',
    rotulo: 'Configurações',
    fim: false,
    icone:
      'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
  },
] as const;

/** Configurações e Onde parei ficam só no menu escondido (e nas faces de cima/baixo do cubo). */
const itensCarrossel = itens.filter((i) => i.para !== '/configuracoes' && i.para !== '/onde-parei');
const ordemDasAbas: readonly string[] = itens.map((i) => i.para);

/** Moldura comum a todas as páginas: cabeçalho, navegação e área principal. */
export function AppShell() {
  const versaoDados = useVersaoDados();
  const { pathname } = useLocation();
  const { prefs } = usePreferencias();
  // Modo foco: dentro de uma aula, o menu some para reduzir distrações.
  const esconder = prefs.modoFoco && pathname.startsWith('/aula/');
  const [consulta, setConsulta] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);
  const navegar = useNavigate();
  useEffect(() => notificarRota(), [pathname]);
  useEffect(() => {
    if (!menuAberto) return;
    const fechar = (e: KeyboardEvent) => e.key === 'Escape' && setMenuAberto(false);
    window.addEventListener('keydown', fechar);
    return () => window.removeEventListener('keydown', fechar);
  }, [menuAberto]);
  useEffect(() => {
    const aba = itensCarrossel.find((i) =>
      i.fim ? pathname === i.para : pathname.startsWith(i.para),
    );
    if (aba) ultimaAba.para = aba.para;
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Pular para o conteúdo
      </a>
      <AvisoAtualizacao />
      <PuxarParaAtualizar />
      <Spotlight />
      <header className="flex items-center gap-4 border-b border-border bg-surface px-4 py-3 sm:px-6">
        {prefs.mostrarMenu && (
          <button
            type="button"
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            onClick={() => setMenuAberto((a) => !a)}
            className="flex h-10 shrink-0 items-center gap-2 rounded-lg border border-border bg-bg px-3 text-sm font-medium"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="hidden sm:inline">Menu</span>
            <span className="sr-only sm:hidden">Menu</span>
          </button>
        )}
        <NavLink
          to="/"
          aria-label="TechMaster Academy — ir para o painel"
          className="rounded-lg"
          onClick={() => window.dispatchEvent(new Event('tm:abertura'))}
        >
          <Logo />
        </NavLink>
        <form
          role="search"
          className="ml-auto flex min-w-0 flex-1 justify-end"
          onSubmit={(e) => {
            e.preventDefault();
            void navegar(`/busca?q=${encodeURIComponent(consulta)}`);
          }}
        >
          <label className="flex h-10 w-full max-w-sm items-center gap-2 rounded-lg border border-border bg-bg px-3 text-muted">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <span className="sr-only">Buscar aulas, termos e laboratórios</span>
            <input
              type="search"
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              placeholder="Buscar…"
              className="min-w-0 flex-1 bg-transparent text-text outline-offset-4"
            />
            <kbd className="hidden rounded border border-border px-1.5 text-[11px] sm:inline">
              Ctrl K
            </kbd>
          </label>
        </form>
        <div className="hidden sm:block">
          <ControleTexto />
        </div>
        <BotaoAtualizar compacto />
        <IndicadorSync />
      </header>
      {!esconder && prefs.mostrarCubo && <PadNavegacao abas={itensCarrossel} />}
      <div className="flex flex-1 flex-wrap content-start sm:content-stretch">
        {menuAberto && prefs.mostrarMenu && (
          <div
            aria-hidden="true"
            className="fixed inset-0 top-16 z-20 bg-black/40"
            onClick={() => setMenuAberto(false)}
          />
        )}
        <nav
          id="menu-principal"
          hidden={esconder && !menuAberto}
          aria-label="Principal"
          className={`${menuAberto && prefs.mostrarMenu ? 'translate-x-0' : '-translate-x-[calc(100%-18px)]'} fixed top-16 bottom-0 left-0 z-30 flex w-56 flex-col gap-1 border-r border-border bg-surface p-3 text-sm font-medium whitespace-nowrap shadow-xl transition-transform duration-200 focus-within:translate-x-0 hover:translate-x-0 motion-reduce:transition-none`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[3px] h-12 w-1 -translate-y-1/2 rounded-full bg-primary/60"
          />
          {itens.map((item) => (
            <NavLink
              key={item.para}
              to={item.para}
              end={item.fim}
              onClick={(e) => {
                setMenuAberto(false);
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey)
                  return;
                if (item.para === pathname) return;
                e.preventDefault();
                const atual = itens.find((i) =>
                  i.fim ? pathname === i.para : pathname.startsWith(i.para),
                );
                navegarComCubo(
                  navegar,
                  item.para,
                  direcaoEntre(atual?.para ?? '/', item.para, ordemDasAbas),
                );
              }}
              className={({ isActive }) =>
                `flex min-h-11 items-center rounded-lg px-3 ${
                  isActive
                    ? 'bg-primary-soft text-text'
                    : 'text-muted hover:bg-surface-2 hover:text-text'
                }`
              }
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={item.icone} />
              </svg>
              {item.rotulo}
            </NavLink>
          ))}
          <div className="mt-auto pt-3 sm:hidden">
            <ControleTexto />
          </div>
        </nav>
        <main
          id="conteudo"
          tabIndex={-1}
          className="min-w-0 flex-[999_1_560px] pt-8 pr-4 pb-44 pl-7 sm:px-10 sm:pt-8 sm:pb-44"
        >
          <div className="mx-auto max-w-4xl">
            {/* Quando chega progresso de outro aparelho, a tela é remontada e relê os dados. */}
            <div key={versaoDados} className="contents">
              <div key={pathname} className="tm-pagina">
                <Outlet />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
