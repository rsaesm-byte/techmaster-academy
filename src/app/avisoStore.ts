import { notificarVersaoNova } from '@/app/notificacao';
import { aoTerAtualizacao } from '@/app/offline';
import { avisoAdiado, haVersaoNova, versaoPublicada } from '@/app/versao';

/**
 * Estado do aviso de versão nova (um só para o app inteiro).
 * pendente: versão publicada que ainda não está instalada ("?" = o service worker avisou, sem número).
 */
type Ouvinte = () => void;
let pendente: string | null = null;
let ultimaChecagem = 0;
const ouvintes = new Set<Ouvinte>();

function mudar(v: string | null) {
  if (v === pendente) return;
  pendente = v;
  ouvintes.forEach((o) => o());
}

export const lerPendente = () => pendente;

export function ouvirPendente(o: Ouvinte) {
  ouvintes.add(o);
  return () => {
    ouvintes.delete(o);
  };
}

/** Consulta versao.json. Sem forçar, respeita 45 s entre consultas e o "lembrar depois". */
export async function checarVersao(forcar = false): Promise<void> {
  if (!forcar && Date.now() - ultimaChecagem < 45_000) return;
  ultimaChecagem = Date.now();
  const v = await versaoPublicada();
  if (v === null) return;
  if (!haVersaoNova(v)) return mudar(null);
  if (!forcar && avisoAdiado(v)) return;
  mudar(v);
  void notificarVersaoNova(v);
}

/** Liga as checagens: ao abrir, a cada 5 minutos, ao voltar para o app e ao reconectar. */
export function iniciarChecagens(): () => void {
  const inicio = window.setTimeout(() => void checarVersao(true), 3500);
  const ciclo = window.setInterval(() => void checarVersao(), 5 * 60_000);
  const voltou = () => {
    if (!document.hidden) void checarVersao();
  };
  const online = () => void checarVersao(true);
  document.addEventListener('visibilitychange', voltou);
  window.addEventListener('online', online);
  const sw = aoTerAtualizacao(() => {
    if (pendente === null) mudar('?');
  });
  return () => {
    window.clearTimeout(inicio);
    window.clearInterval(ciclo);
    document.removeEventListener('visibilitychange', voltou);
    window.removeEventListener('online', online);
    sw();
  };
}

/** Esconde o aviso (depois de "lembrar depois") sem mexer na versão pendente do botão. */
export function dispensar() {
  mudar(null);
}
