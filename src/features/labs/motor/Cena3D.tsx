import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  GridHelper,
  Group,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  Sprite,
  SpriteMaterial,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Snapshot } from './tipos';

interface Props {
  snap: Snapshot;
  reduzirMovimento: boolean;
  /** Chamado se o WebGL falhar de forma irrecuperável (o chamador mostra o 2D). */
  aoFalhar: (motivo: string) => void;
  /** Aumenta para pedir "enquadrar tudo" (reset de câmera). */
  resetCamera: number;
  zoom: number;
}

interface Item {
  grupo: Group;
  caixa: Mesh<BoxGeometry, MeshStandardMaterial>;
  rotulo: Sprite;
  textura: CanvasTexture;
  canvas: HTMLCanvasElement;
  ultimo: string;
  alvoY: number;
}

const AZUL = new Color('#3b82f6');
const AMBAR = new Color('#f59e0b');

function desenharRotulo(item: Item, nome: string, valor: number, ativo: boolean) {
  const chave = `${nome}|${valor}|${ativo}`;
  if (item.ultimo === chave) return;
  item.ultimo = chave;
  const c = item.canvas.getContext('2d');
  if (!c) return;
  const { width: w, height: h } = item.canvas;
  c.clearRect(0, 0, w, h);
  c.fillStyle = ativo ? '#fff7e0' : '#ffffff';
  c.strokeStyle = ativo ? '#b45309' : '#1e3a8a';
  c.lineWidth = 6;
  c.beginPath();
  c.roundRect(6, 6, w - 12, h - 12, 24);
  c.fill();
  c.stroke();
  c.fillStyle = '#111827';
  c.textAlign = 'center';
  let tam = 34;
  c.font = `600 ${tam}px ui-monospace, monospace`;
  while (c.measureText(`int ${nome}`).width > w - 36 && tam > 14) {
    tam -= 2;
    c.font = `600 ${tam}px ui-monospace, monospace`;
  }
  c.fillText(`int ${nome}`, w / 2, 52);
  c.font = '700 64px ui-monospace, monospace';
  c.fillText(String(valor), w / 2, 118);
  item.textura.needsUpdate = true;
}

export default function Cena3D({ snap, reduzirMovimento, aoFalhar, resetCamera, zoom }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{
    sincronizar: (s: Snapshot) => void;
    reset: () => void;
    zoomar: (z: number) => void;
  } | null>(null);
  const reduzirRef = useRef(reduzirMovimento);
  const falhar = useRef(aoFalhar);
  const ultimoSnap = useRef(snap);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const host2: HTMLDivElement = el;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      falhar.current(e instanceof Error ? e.message : 'WebGL indisponível');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const canvasGl = renderer.domElement;
    canvasGl.setAttribute('aria-hidden', 'true');
    canvasGl.style.display = 'block';
    canvasGl.style.touchAction = 'none';
    el.appendChild(canvasGl);

    const scene = new Scene();
    const camera = new OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
    const posicaoInicial = () => camera.position.set(7, 6.5, 7);
    posicaoInicial();
    camera.lookAt(0, 0, 0);

    scene.add(new AmbientLight('#ffffff', 1.7));
    const sol = new DirectionalLight('#ffffff', 2.2);
    sol.position.set(4, 8, 5);
    scene.add(sol);
    const piso = new GridHelper(14, 14, '#64748b', '#94a3b8');
    piso.position.y = -0.01;
    scene.add(piso);

    const itens = new Map<string, Item>();
    const caixaGeo = new BoxGeometry(1.7, 1, 1.7);
    const materiais: MeshStandardMaterial[] = [];

    const controles = new OrbitControls(camera, canvasGl);
    controles.enablePan = false;
    controles.enableDamping = false;
    controles.minZoom = 0.6;
    controles.maxZoom = 2.2;
    controles.maxPolarAngle = Math.PI / 2.15;
    controles.target.set(0, 0.4, 0);
    controles.update();

    let desenhando = false;
    let visivel = true;
    let quadro = 0;

    function desenhar() {
      renderer.render(scene, camera);
    }
    function pedirQuadro() {
      if (!desenhando && visivel) {
        desenhando = true;
        quadro = requestAnimationFrame(passo);
      }
    }
    function passo() {
      desenhando = false;
      let animando = false;
      for (const it of itens.values()) {
        const dy = it.alvoY - it.grupo.position.y;
        if (Math.abs(dy) > 0.004 && !reduzirRef.current) {
          it.grupo.position.y += dy * 0.22;
          animando = true;
        } else {
          it.grupo.position.y = it.alvoY;
        }
      }
      desenhar();
      if (animando) pedirQuadro();
    }
    controles.addEventListener('change', pedirQuadro);

    function ajustar() {
      const w = Math.max(host2.clientWidth, 1);
      const h = Math.max(host2.clientHeight, 1);
      renderer.setSize(w, h, false);
      canvasGl.style.width = '100%';
      canvasGl.style.height = '100%';
      const meio = 3.4;
      const asp = w / h;
      camera.left = -meio * asp;
      camera.right = meio * asp;
      camera.top = meio;
      camera.bottom = -meio;
      camera.updateProjectionMatrix();
      pedirQuadro();
    }
    const ro = new ResizeObserver(ajustar);
    ro.observe(el);
    ajustar();

    const io = new IntersectionObserver((es) => {
      visivel = es.some((e) => e.isIntersecting);
      if (visivel) pedirQuadro();
    });
    io.observe(el);

    const aoPerder = (ev: Event) => {
      ev.preventDefault();
      falhar.current('O contexto WebGL foi perdido.');
    };
    canvasGl.addEventListener('webglcontextlost', aoPerder);

    function sincronizar(s: Snapshot) {
      const nomes = new Set(s.variaveis.map((v) => v.nome));
      for (const [nome, it] of itens) {
        if (!nomes.has(nome)) {
          scene.remove(it.grupo);
          it.textura.dispose();
          it.rotulo.material.dispose();
          it.caixa.material.dispose();
          itens.delete(nome);
        }
      }
      const n = s.variaveis.length;
      s.variaveis.forEach((v, i) => {
        let it = itens.get(v.nome);
        if (!it) {
          const grupo = new Group();
          const mat = new MeshStandardMaterial({ color: AZUL, roughness: 0.55 });
          materiais.push(mat);
          const caixa = new Mesh(caixaGeo, mat);
          caixa.position.y = 0.5;
          grupo.add(caixa);
          const canvas = document.createElement('canvas');
          canvas.width = 256;
          canvas.height = 144;
          const textura = new CanvasTexture(canvas);
          const rotulo = new Sprite(new SpriteMaterial({ map: textura, depthTest: false }));
          rotulo.scale.set(2.5, 1.4, 1);
          rotulo.position.set(0, 1.75, 0);
          rotulo.renderOrder = 10;
          grupo.add(rotulo);
          it = { grupo, caixa, rotulo, textura, canvas, ultimo: '', alvoY: 0 };
          // entra de cima (animação de "criar compartimento")
          grupo.position.y = reduzirRef.current ? 0 : 2.2;
          scene.add(grupo);
          itens.set(v.nome, it);
        }
        const d = (i - (n - 1) / 2) * 2.3;
        // alinhado ao eixo horizontal da tela (a câmera olha na diagonal)
        it.grupo.position.x = d;
        it.grupo.position.z = -d;
        it.alvoY = v.alteradaAgora ? 0.35 : 0;
        it.caixa.material.color.copy(v.alteradaAgora ? AMBAR : AZUL);
        desenharRotulo(it, v.nome, v.valor, v.alteradaAgora);
      });
      pedirQuadro();
    }

    api.current = {
      sincronizar,
      reset: () => {
        posicaoInicial();
        controles.target.set(0, 0.4, 0);
        camera.zoom = 1;
        camera.updateProjectionMatrix();
        controles.update();
        pedirQuadro();
      },
      zoomar: (z) => {
        camera.zoom = Math.min(2.2, Math.max(0.6, z));
        camera.updateProjectionMatrix();
        pedirQuadro();
      },
    };
    sincronizar(ultimoSnap.current);

    return () => {
      api.current = null;
      cancelAnimationFrame(quadro);
      ro.disconnect();
      io.disconnect();
      controles.removeEventListener('change', pedirQuadro);
      controles.dispose();
      canvasGl.removeEventListener('webglcontextlost', aoPerder);
      for (const it of itens.values()) {
        it.textura.dispose();
        it.rotulo.material.dispose();
      }
      materiais.forEach((m) => m.dispose());
      caixaGeo.dispose();
      piso.geometry.dispose();
      (piso.material as { dispose(): void }).dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvasGl.remove();
    };
  }, []);

  useEffect(() => {
    reduzirRef.current = reduzirMovimento;
    falhar.current = aoFalhar;
    ultimoSnap.current = snap;
  });
  useEffect(() => api.current?.sincronizar(snap), [snap]);
  useEffect(() => {
    if (resetCamera > 0) api.current?.reset();
  }, [resetCamera]);
  useEffect(() => api.current?.zoomar(zoom), [zoom]);

  return (
    <div
      ref={host}
      className="h-72 w-full overflow-hidden rounded-2xl border border-border bg-surface-2 sm:h-80"
    />
  );
}
