import { useEffect, useRef, useState } from 'react';
import { verificarAtualizacao } from '@/app/offline';

const LIMITE = 80;
const IGNORAR =
  'input, textarea, select, canvas, [contenteditable], dialog, [role="dialog"], [role="alertdialog"], .upd-card';

/** Tem algum elemento acima do dedo rolado? Então a tela não está no topo. */
function rolado(alvo: EventTarget | null): boolean {
  for (let n = alvo as HTMLElement | null; n && n !== document.body; n = n.parentElement) {
    if (n.scrollTop > 0) return true;
  }
  return window.scrollY > 0;
}

/**
 * Puxar para atualizar (celular): com a tela no topo, deslize o dedo para baixo e solte.
 * Procura uma versão nova e a aplica; sem versão nova, mostra um ✓ e some.
 */
export function PuxarParaAtualizar() {
  const el = useRef<HTMLDivElement>(null);
  const [icone, setIcone] = useState('↓');

  useEffect(() => {
    const bolha = el.current;
    if (!bolha || !('ontouchstart' in window)) return;
    let st: { x: number; y: number; ativo: boolean; d: number } | null = null;
    let ocupado = false;

    const limpar = () => {
      bolha.classList.remove('on', 'pronto', 'gira');
      bolha.style.transform = '';
      setIcone('↓');
    };
    const inicio = (e: TouchEvent) => {
      st = null;
      const alvo = e.target as HTMLElement | null;
      if (e.touches.length !== 1 || ocupado || alvo?.closest(IGNORAR) || rolado(alvo)) return;
      const t = e.touches[0];
      if (t) st = { x: t.clientX, y: t.clientY, ativo: false, d: 0 };
    };
    const mover = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!st || !t) return;
      const dy = t.clientY - st.y;
      const dx = t.clientX - st.x;
      if (!st.ativo) {
        if (dy < 0 || (Math.abs(dx) > 12 && Math.abs(dx) > dy)) {
          st = null;
          return;
        }
        if (dy > 14 && dy > Math.abs(dx) * 1.5) st.ativo = true;
        else return;
      }
      if (e.cancelable) e.preventDefault();
      st.d = Math.min(dy * 0.55, 120);
      bolha.classList.add('on');
      bolha.style.transform = `translateY(${st.d - 14}px)`;
      bolha.classList.toggle('pronto', st.d >= LIMITE);
      setIcone(st.d >= LIMITE ? '↑' : '↓');
    };
    const fim = async () => {
      if (!st) return;
      const vai = st.ativo && st.d >= LIMITE;
      st = null;
      if (!vai) return limpar();
      ocupado = true;
      bolha.classList.add('gira');
      bolha.style.transform = 'translateY(64px)';
      setIcone('⟳');
      const r = await verificarAtualizacao();
      if (r !== 'aplicando') {
        bolha.classList.remove('gira');
        setIcone(r === 'atual' ? '✓' : '!');
        await new Promise((ok) => setTimeout(ok, 1000));
        limpar();
      }
      ocupado = false;
    };
    window.addEventListener('touchstart', inicio, { passive: true });
    window.addEventListener('touchmove', mover, { passive: false });
    window.addEventListener('touchend', () => void fim());
    window.addEventListener('touchcancel', () => void fim());
    return () => {
      window.removeEventListener('touchstart', inicio);
      window.removeEventListener('touchmove', mover);
    };
  }, []);

  return (
    <div ref={el} className="ptr" aria-hidden="true">
      <i>{icone}</i>
    </div>
  );
}
