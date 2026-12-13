import { lazy, Suspense, useEffect, useState } from 'react';
import { usePreferencias } from '@/app/preferencias';

const Intro3D = lazy(() => import('./Intro3D'));

const EVENTO_REPETIR = 'tm:abertura';
const CHAVE_VISTO = 'tm-intro-visto';
const CHAVE_FORCAR = 'tm-intro-forcar';

function lerSessao(chave: string): string | null {
  try {
    return sessionStorage.getItem(chave);
  } catch {
    return null;
  }
}

/** A abertura toca uma vez por sessão e nunca em automação (a não ser que o teste force). */
function deveAbrir(reduzirPref: boolean): boolean {
  if (typeof window === 'undefined') return false;
  if (lerSessao(CHAVE_VISTO)) return false;
  if (lerSessao(CHAVE_FORCAR)) return true;
  if (reduzirPref) return false;
  if (navigator.webdriver) return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  return true;
}

/** Animação 3D de abertura (WebGL) sobre o app, com botão de pular. */
export function Abertura() {
  const { prefs } = usePreferencias();
  const [aberta, setAberta] = useState(() => deveAbrir(prefs.reduzirMovimento));
  const [rodada, setRodada] = useState(0);
  // Clicar na marca (no cabeçalho) toca a abertura de novo, mesmo com "reduzir movimento":
  // quem pede para ver a animação a quer ver.
  useEffect(() => {
    const repetir = () => {
      setRodada((r) => r + 1);
      setAberta(true);
    };
    window.addEventListener(EVENTO_REPETIR, repetir);
    return () => window.removeEventListener(EVENTO_REPETIR, repetir);
  }, []);
  if (!aberta) return null;
  const terminar = () => {
    try {
      sessionStorage.setItem(CHAVE_VISTO, '1');
    } catch {
      /* sem armazenamento: tocará de novo na próxima carga, sem prejuízo */
    }
    setAberta(false);
  };
  return (
    <Suspense fallback={null}>
      <Intro3D key={rodada} aoTerminar={terminar} />
    </Suspense>
  );
}
