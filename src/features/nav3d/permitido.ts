/** A faixa 3D só aparece fora de automação (a não ser que o teste force) e sem "reduzir movimento". */
export function carrosselPermitido(reduzirPref: boolean): boolean {
  try {
    if (localStorage.getItem('tm-nav3d') === '1') return true;
  } catch {
    /* sem armazenamento */
  }
  if (reduzirPref) return false;
  if (navigator.webdriver) return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
