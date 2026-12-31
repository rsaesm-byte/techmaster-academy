/** Aviso do navegador (como no Órbita Kanban): só quando a pessoa permitiu. Avisa a versão nova e acompanha a atualização com a porcentagem. */
const CHAVE = 'techmaster.atualizacao.notificada';

export const notificacoesSuportadas = () => typeof Notification !== 'undefined';
export const permissaoNotificacao = (): NotificationPermission | 'indisponivel' =>
  notificacoesSuportadas() ? Notification.permission : 'indisponivel';

export async function pedirPermissaoNotificacao(): Promise<
  NotificationPermission | 'indisponivel'
> {
  if (!notificacoesSuportadas()) return 'indisponivel';
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

/** Notifica uma única vez por versão. Usa o service worker (funciona com o app fechado no celular). */
export async function notificarVersaoNova(versao: string): Promise<void> {
  if (!notificacoesSuportadas() || Notification.permission !== 'granted') return;
  try {
    if (localStorage.getItem(CHAVE) === versao) return;
    localStorage.setItem(CHAVE, versao);
    await mostrar('Nova versão disponível. Abra o app para atualizar.', 'versao-nova');
  } catch {
    // Sem permissão efetiva ou navegador sem suporte: o cartão dentro do app continua valendo.
  }
}

async function mostrar(body: string, tag: string) {
  const reg = await navigator.serviceWorker?.getRegistration();
  if (reg) await reg.showNotification('TechMaster Academy', { body, tag });
  else new Notification('TechMaster Academy', { body, tag });
}

/** Notificação única (mesma tag) que se atualiza: "Atualizando… 40%" até "Atualizado — 100%". */
export async function notificarProgresso(pct: number): Promise<void> {
  if (!notificacoesSuportadas() || Notification.permission !== 'granted') return;
  try {
    await mostrar(pct >= 100 ? 'Atualizado — 100%' : `Atualizando… ${pct}%`, 'atualizacao');
  } catch {
    // Sem suporte: o cartão com a porcentagem dentro do app continua valendo.
  }
}
