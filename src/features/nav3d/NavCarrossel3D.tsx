import { useEffect, useRef } from 'react';
import { criarEmblema, type Emblema } from './emblemas';
import {
  CanvasTexture,
  Color,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from 'three';

export interface ItemCarrossel {
  /** Identifica o emblema 3D da aba (a rota). */
  chave: string;
  rotulo: string;
}

interface Props {
  itens: readonly ItemCarrossel[];
  /** Índice da aba aberta (-1 quando a rota não é uma das abas). */
  ativo: number;
  aoEscolher: (indice: number) => void;
}

const VOLTA = Math.PI * 2;

function variavel(nome: string, padrao: string): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(nome).trim();
  return v || padrao;
}

function desenharCartao(item: ItemCarrossel, ativa: boolean): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 224;
  const g = c.getContext('2d');
  if (g) {
    const primaria = variavel('--tm-primary', '#1d4ed8');
    const fundo = variavel(ativa ? '--tm-primary-soft' : '--tm-surface-2', '#e2e8f0');
    const texto = variavel('--tm-text', '#0f172a');
    const suave = variavel('--tm-muted', '#475569');
    g.clearRect(0, 0, 512, 224);
    g.beginPath();
    g.roundRect(8, 8, 496, 208, 36);
    g.fillStyle = fundo;
    g.fill();
    g.lineWidth = ativa ? 8 : 3;
    g.strokeStyle = ativa ? primaria : variavel('--tm-border', '#94a3b8');
    g.stroke();
    g.fillStyle = ativa ? texto : suave;
    g.font = '700 56px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(item.rotulo, 196, 112, 296);
  }
  const tx = new CanvasTexture(c);
  tx.colorSpace = SRGBColorSpace;
  tx.anisotropy = 4;
  return tx;
}

/** Faixa WebGL com as abas do menu num carrossel 3D (decorativa: o menu real é o <nav>). */
export default function NavCarrossel3D({ itens, ativo, aoEscolher }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const ativoRef = useRef(ativo);
  const escolherRef = useRef(aoEscolher);
  const sincronizarRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    ativoRef.current = ativo;
    escolherRef.current = aoEscolher;
    sincronizarRef.current?.();
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      canvas.hidden = true;
      return;
    }
    renderer.setClearColor(new Color('#000000'), 0);
    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 5, 0.1, 100);
    const n = itens.length;
    const passo = VOLTA / n;
    const geo = new PlaneGeometry(3.0, 1.3);
    let texInativa: CanvasTexture[] = [];
    let texAtiva: CanvasTexture[] = [];
    const malhas = itens.map(() => {
      const m = new Mesh(geo, new MeshBasicMaterial({ transparent: true, side: 2 }));
      scene.add(m);
      return m;
    });
    const refazerTexturas = () => {
      [...texInativa, ...texAtiva].forEach((t) => t.dispose());
      texInativa = itens.map((i) => desenharCartao(i, false));
      texAtiva = itens.map((i) => desenharCartao(i, true));
    };
    refazerTexturas();
    const emblemas: Emblema[] = itens.map((it, i) => {
      const e = criarEmblema(it.chave);
      e.grupo.position.set(-1.02, 0, 0.12);
      e.grupo.scale.setScalar(0.74);
      malhas[i]?.add(e.grupo);
      return e;
    });
    const energias = itens.map(() => 0);
    const inicioT = performance.now();

    let rot = 0;
    let alvo = 0;
    let rx = 4;
    let rz = 1.8;
    let quadro = 0;
    let arrastando = false;
    let quadroPendente = false;
    let visivel = true;
    // Holofote: a aba sob o ponteiro cresce e acende; as outras escurecem.
    let sobre = -1;
    let mistura = 0;
    const foco = itens.map(() => 0);

    const desenhar = () => {
      quadroPendente = false;
      const tempo = (performance.now() - inicioT) / 1000;
      mistura += ((sobre >= 0 ? 1 : 0) - mistura) * 0.14;
      malhas.forEach((m, i) => {
        const th = i * passo + rot;
        const prof = (Math.cos(th) + 1) / 2; // 1 = de frente, 0 = atrás
        m.position.set(Math.sin(th) * rx, 0, (Math.cos(th) - 1) * rz);
        m.rotation.y = Math.sin(th) * 0.4;
        const fo = (foco[i] = (foco[i] ?? 0) + ((i === sobre ? 1 : 0) - (foco[i] ?? 0)) * 0.18);
        m.scale.setScalar((0.8 + 0.2 * prof) * (1 + 0.2 * fo));
        m.position.z += 0.7 * fo;
        m.rotation.y *= 1 - 0.75 * fo;
        const mat = m.material as MeshBasicMaterial;
        mat.map = (i === ativoRef.current ? texAtiva[i] : texInativa[i]) ?? null;
        mat.opacity = Math.min(1, (0.3 + 0.7 * prof) * (1 - 0.5 * mistura * (1 - fo)) + 0.6 * fo);
        mat.color.setScalar((0.45 + 0.55 * prof) * (1 - 0.6 * mistura * (1 - fo)) + 0.55 * fo);
        mat.needsUpdate = true;
        m.renderOrder = Math.round(prof * 100) + Math.round(fo * 200);
        const em = emblemas[i];
        if (em) {
          const alvoE = i === ativoRef.current ? 1 : 0;
          energias[i] = (energias[i] ?? 0) + (alvoE - (energias[i] ?? 0)) * 0.08;
          em.animar(tempo, energias[i] ?? 0);
          const f = Math.min(1, (0.3 + 0.7 * prof) * (1 - 0.5 * mistura * (1 - fo)) + 0.6 * fo);
          em.materiais.forEach((x) => (x.mat.opacity = x.base * f));
          em.grupo.scale.setScalar(0.74 * (1 + 0.18 * (energias[i] ?? 0)));
        }
      });
      renderer.render(scene, camera);
    };
    const pedir = () => {
      if (quadroPendente) return;
      quadroPendente = true;
      quadro = requestAnimationFrame(passoAnim);
    };
    const passoAnim = () => {
      const d = alvo - rot;
      if (Math.abs(d) < 0.0005) rot = alvo;
      else rot += d * 0.18;
      desenhar();
      if (visivel) pedir();
    };

    const aplicarAtivo = () => {
      const k = ativoRef.current;
      if (k >= 0 && !arrastando) {
        const base = -k * passo;
        alvo = base + Math.round((rot - base) / VOLTA) * VOLTA;
      }
      pedir();
    };
    sincronizarRef.current = aplicarAtivo;

    const medir = () => {
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 96;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(0, 0.6, 4.6);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      const visivelL = 2 * Math.tan((camera.fov * Math.PI) / 360) * 4.6 * camera.aspect;
      rx = Math.min(Math.max(visivelL * 0.36, 3.2), 11);
      rz = 1.8;
      pedir();
    };
    medir();
    const io = new IntersectionObserver((es) => {
      visivel = es.some((x) => x.isIntersecting) && !document.hidden;
      if (visivel) pedir();
    });
    io.observe(canvas);
    const aoVisibilidade = () => {
      visivel = !document.hidden;
      if (visivel) pedir();
    };
    document.addEventListener('visibilitychange', aoVisibilidade);
    const ro = new ResizeObserver(medir);
    ro.observe(canvas);
    aplicarAtivo();

    // ── interação: arrastar, rodar a roda e tocar num cartão ──────────
    const raio = new Raycaster();
    const ponteiro = new Vector2();
    let x0 = 0;
    let movido = 0;
    let rot0 = 0;
    const indiceMaisProximo = () => {
      const k = Math.round(-rot / passo);
      return ((k % n) + n) % n;
    };
    let eraAberta = true;
    const aoBaixar = (e: PointerEvent) => {
      // No toque, o primeiro contato só abre a faixa; o toque seguinte escolhe a aba.
      eraAberta =
        e.pointerType === 'mouse' || !!canvas.closest('[data-nav3d]')?.hasAttribute('data-aberta');
      arrastando = true;
      x0 = e.clientX;
      movido = 0;
      rot0 = rot;
      canvas.setPointerCapture(e.pointerId);
    };
    const aoMover = (e: PointerEvent) => {
      if (!arrastando) {
        const r = canvas.getBoundingClientRect();
        ponteiro.set(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          -((e.clientY - r.top) / r.height) * 2 + 1,
        );
        raio.setFromCamera(ponteiro, camera);
        const topo = raio.intersectObjects(malhas, false)[0];
        sobre = topo ? malhas.findIndex((m) => m === topo.object) : -1;
        canvas.style.cursor = sobre >= 0 ? 'pointer' : '';
        return;
      }
      sobre = indiceMaisProximo();
      const dx = e.clientX - x0;
      movido = Math.max(movido, Math.abs(dx));
      if (movido >= 6) canvas.closest('[data-nav3d]')?.setAttribute('data-arrastando', '1');
      rot = rot0 + dx * 0.006;
      alvo = rot;
      pedir();
    };
    const aoSoltar = (e: PointerEvent) => {
      if (!arrastando) return;
      arrastando = false;
      sobre = -1;
      canvas.closest('[data-nav3d]')?.removeAttribute('data-arrastando');
      if (movido < 6) {
        if (!eraAberta) {
          aplicarAtivo();
          return;
        }
        const r = canvas.getBoundingClientRect();
        ponteiro.set(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          -((e.clientY - r.top) / r.height) * 2 + 1,
        );
        raio.setFromCamera(ponteiro, camera);
        const hit = raio.intersectObjects(malhas, false)[0];
        if (hit) escolherRef.current(malhas.findIndex((m) => m === hit.object));
        aplicarAtivo();
        return;
      }
      const k = indiceMaisProximo();
      alvo = -k * passo + Math.round((rot + k * passo) / VOLTA) * VOLTA;
      escolherRef.current(k);
      pedir();
    };
    let travaRoda = 0;
    const aoRodar = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const dom = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dom) < 8) return;
      e.preventDefault();
      const agora = performance.now();
      if (agora < travaRoda) return;
      travaRoda = agora + 350;
      const atual = ativoRef.current >= 0 ? ativoRef.current : indiceMaisProximo();
      escolherRef.current((atual + (dom > 0 ? 1 : -1) + n) % n);
    };
    canvas.addEventListener('pointerdown', aoBaixar);
    canvas.addEventListener('pointermove', aoMover);
    const aoSair = () => {
      sobre = -1;
      canvas.style.cursor = '';
    };
    canvas.addEventListener('pointerleave', aoSair);
    canvas.addEventListener('pointerup', aoSoltar);
    canvas.addEventListener('pointercancel', aoSoltar);
    canvas.addEventListener('wheel', aoRodar, { passive: false });

    const mo = new MutationObserver(() => {
      refazerTexturas();
      pedir();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      sincronizarRef.current = null;
      cancelAnimationFrame(quadro);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', aoVisibilidade);
      emblemas.forEach((e) => e.descartar());
      mo.disconnect();
      canvas.removeEventListener('pointerdown', aoBaixar);
      canvas.removeEventListener('pointermove', aoMover);
      canvas.removeEventListener('pointerleave', aoSair);
      canvas.removeEventListener('pointerup', aoSoltar);
      canvas.removeEventListener('pointercancel', aoSoltar);
      canvas.removeEventListener('wheel', aoRodar);
      [...texInativa, ...texAtiva].forEach((t) => t.dispose());
      malhas.forEach((m) => (m.material as MeshBasicMaterial).dispose());
      geo.dispose();
      renderer.dispose();
    };
  }, [itens]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-testid="nav3d"
      className="block h-full w-full cursor-grab touch-pan-y bg-transparent active:cursor-grabbing"
    />
  );
}
