/** Aviso do navegador (como no Órbita Kanban): só quando a pessoa permitiu e o app está em segundo plano. */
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
  if (!notificacoesSuportadas() || Notification.permission !== 'granted' || !document.hidden)
    return;
  try {
    if (localStorage.getItem(CHAVE) === versao) return;
    localStorage.setItem(CHAVE, versao);
    const titulo = 'TechMaster Academy';
    const opcoes = {
      body: 'Nova versão disponível. Abra o app para atualizar.',
      tag: 'versao-nova',
    };
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification(titulo, opcoes);
    else new Notification(titulo, opcoes);
  } catch {
    // Sem permissão efetiva ou navegador sem suporte: o cartão dentro do app continua valendo.
  }
}
