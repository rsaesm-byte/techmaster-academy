import { usePreferencias } from '@/app/preferencias';

function Interruptor({
  rotulo,
  dica,
  ligado,
  desabilitado,
  aoMudar,
}: {
  rotulo: string;
  dica: string;
  ligado: boolean;
  desabilitado?: boolean;
  aoMudar: (v: boolean) => void;
}) {
  return (
    <label
      className={`flex min-h-11 items-start gap-3 ${desabilitado ? 'opacity-60' : 'cursor-pointer'}`}
    >
      <input
        type="checkbox"
        role="switch"
        checked={ligado}
        disabled={desabilitado}
        onChange={(e) => aoMudar(e.target.checked)}
        className="mt-1 size-5 accent-[var(--tm-primary)]"
      />
      <span>
        <span className="block font-medium">{rotulo}</span>
        <span className="block text-sm text-muted">{dica}</span>
      </span>
    </label>
  );
}

/** Liga e desliga os itens da barra do topo e os atalhos de navegação. */
export function BarraTopo() {
  const { prefs, mudar } = usePreferencias();
  // Pelo menos uma forma de navegar precisa continuar visível (Menu ou cubo).
  const ultimaNavegacao = (qual: 'menu' | 'cubo') =>
    qual === 'menu'
      ? prefs.mostrarMenu && !prefs.mostrarCubo
      : prefs.mostrarCubo && !prefs.mostrarMenu;
  return (
    <section
      aria-labelledby="barra-topo"
      className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6"
    >
      <h2 id="barra-topo" className="m-0 text-lg font-semibold">
        Barra do topo e navegação
      </h2>
      <Interruptor
        rotulo="Botão Menu no topo"
        dica="Abre o menu lateral. Desligado, o menu continua na borda esquerda da tela (passe o mouse ou o dedo)."
        ligado={prefs.mostrarMenu}
        desabilitado={ultimaNavegacao('menu')}
        aoMudar={(v) => mudar({ mostrarMenu: v })}
      />
      <Interruptor
        rotulo="Cubo de navegação"
        dica="O controle redondo no canto da tela, que gira entre as abas."
        ligado={prefs.mostrarCubo}
        desabilitado={ultimaNavegacao('cubo')}
        aoMudar={(v) => mudar({ mostrarCubo: v })}
      />
      <Interruptor
        rotulo="Botões de tamanho da letra (A−, A+, Auto)"
        dica="Aparecem no topo e no menu. Você ainda pode escolher o tamanho aqui em Configurações."
        ligado={prefs.mostrarTamanhoLetra}
        aoMudar={(v) => mudar({ mostrarTamanhoLetra: v })}
      />
      <p className="m-0 text-sm text-muted">
        Pelo menos o Menu ou o cubo precisa ficar ligado, para você nunca ficar sem navegação. A
        busca (Ctrl K) funciona sempre.
      </p>
    </section>
  );
}
