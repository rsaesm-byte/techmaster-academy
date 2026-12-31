import { proximoTamanho, usePreferencias } from '@/app/preferencias';

/** Botões A− / A+ e "Auto" (a letra acompanha a largura da tela). */
export function ControleTexto() {
  const { prefs, mudar } = usePreferencias();
  const t = prefs.tamanhoTexto;
  if (!prefs.mostrarTamanhoLetra) return null;
  const botao =
    'flex h-10 min-w-10 items-center justify-center rounded-lg border border-border bg-bg px-2 text-sm font-semibold disabled:opacity-40';
  return (
    <div role="group" aria-label="Tamanho da letra" className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        className={botao}
        aria-label="Diminuir letra"
        disabled={t === 'pequeno'}
        onClick={() => mudar({ tamanhoTexto: proximoTamanho(t, -1) })}
      >
        A−
      </button>
      <button
        type="button"
        className={botao}
        aria-label="Aumentar letra"
        disabled={t === 'muito-grande'}
        onClick={() => mudar({ tamanhoTexto: proximoTamanho(t, 1) })}
      >
        A+
      </button>
      <button
        type="button"
        className={`${botao} ${t === 'auto' ? 'border-primary bg-primary-soft' : ''}`}
        aria-pressed={t === 'auto'}
        title="Ajusta o tamanho da letra à largura da tela"
        onClick={() => mudar({ tamanhoTexto: t === 'auto' ? 'normal' : 'auto' })}
      >
        Auto
      </button>
    </div>
  );
}
