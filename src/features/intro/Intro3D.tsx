import { useEffect, useRef, useState } from 'react';
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  Line,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  ShapeGeometry,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  WebGLRenderer,
  DoubleSide,
} from 'three';

const v = (a: ArrayLike<number>, i: number) => a[i] ?? 0;
const DURACAO = 6.8;
const SAIDA = 0.6;

/** Aleatório determinístico: a abertura é sempre a mesma. */
function semente(n: number) {
  let s = n >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const suave = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const faixa = (t: number, a: number, b: number) => suave((t - a) / (b - a));

function glifo(texto: string, cor: string): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  if (g) {
    g.font = '700 64px ui-monospace, SFMono-Regular, Menlo, monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = cor;
    g.shadowBlur = 22;
    g.fillStyle = cor;
    g.fillText(texto, 128, 66);
  }
  return new CanvasTexture(c);
}

const GLIFOS = ['</>', '{ }', 'SQL', '0101', 'IA', 'TCP/IP', 'λ', 'git', 'API', 'Linux'];
const CORES = ['#22d3ee', '#818cf8', '#e879f9', '#fbbf24'];

interface Props {
  aoTerminar: () => void;
}

export default function Intro3D({ aoTerminar }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fase, setFase] = useState<'rodando' | 'saindo'>('rodando');
  const terminouRef = useRef(false);
  const aoTerminarRef = useRef(aoTerminar);
  useEffect(() => {
    aoTerminarRef.current = aoTerminar;
  });

  const encerrar = () => {
    if (terminouRef.current) return;
    terminouRef.current = true;
    setFase('saindo');
    window.setTimeout(() => aoTerminarRef.current(), SAIDA * 1000);
  };
  const encerrarRef = useRef(encerrar);
  useEffect(() => {
    encerrarRef.current = encerrar;
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false });
    } catch {
      encerrarRef.current();
      return;
    }
    renderer.setClearColor(new Color('#040a1c'), 1);
    const scene = new Scene();
    const camera = new PerspectiveCamera(50, 1, 0.1, 100);
    const rnd = semente(2026);

    // ── Rede de nós (a esfera de dados) ──────────────────────────────
    const N = 240;
    const R = 4.1;
    const alvo = new Float32Array(N * 3);
    const inicio = new Float32Array(N * 3);
    const atual = new Float32Array(N * 3);
    const cor = new Float32Array(N * 3);
    const c1 = new Color('#22d3ee');
    const c2 = new Color('#6366f1');
    const c3 = new Color('#e879f9');
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.399963;
      const k = R * (0.94 + rnd() * 0.12);
      alvo[i * 3] = Math.cos(th) * r * k;
      alvo[i * 3 + 1] = y * k;
      alvo[i * 3 + 2] = Math.sin(th) * r * k;
      const a = rnd() * Math.PI * 2;
      const b = Math.acos(2 * rnd() - 1);
      const d = 12 + rnd() * 10;
      inicio[i * 3] = Math.sin(b) * Math.cos(a) * d;
      inicio[i * 3 + 1] = Math.cos(b) * d;
      inicio[i * 3 + 2] = Math.sin(b) * Math.sin(a) * d;
      const m = (y + 1) / 2;
      const cc = m < 0.5 ? c1.clone().lerp(c2, m * 2) : c2.clone().lerp(c3, (m - 0.5) * 2);
      cor[i * 3] = cc.r;
      cor[i * 3 + 1] = cc.g;
      cor[i * 3 + 2] = cc.b;
    }
    atual.set(inicio);
    const geoPontos = new BufferGeometry();
    geoPontos.setAttribute('position', new BufferAttribute(atual, 3));
    geoPontos.setAttribute('color', new BufferAttribute(cor, 3));
    const matPontos = new PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: AdditiveBlending,
      depthWrite: false,
    });
    const pontos = new Points(geoPontos, matPontos);

    const pares: number[] = [];
    for (let i = 0; i < N && pares.length < 1100; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = v(alvo, i * 3) - v(alvo, j * 3);
        const dy = v(alvo, i * 3 + 1) - v(alvo, j * 3 + 1);
        const dz = v(alvo, i * 3 + 2) - v(alvo, j * 3 + 2);
        if (dx * dx + dy * dy + dz * dz < 1.55) pares.push(i, j);
      }
    }
    const posLinhas = new Float32Array(pares.length * 3);
    const geoLinhas = new BufferGeometry();
    geoLinhas.setAttribute('position', new BufferAttribute(posLinhas, 3));
    const matLinhas = new LineBasicMaterial({
      color: new Color('#6ea8ff'),
      transparent: true,
      opacity: 0,
      blending: AdditiveBlending,
      depthWrite: false,
    });
    const linhas = new LineSegments(geoLinhas, matLinhas);

    const rede = new Group();
    rede.add(linhas, pontos);
    scene.add(rede);

    // ── O logo "Camadas" em 3D ───────────────────────────────────────
    const logo = new Group();
    const losango = [
      [0, -1.7],
      [2.9, 0],
      [0, 1.7],
      [-2.9, 0],
    ] as const;
    const forma = new Shape();
    losango.forEach(([x, z], i) => (i === 0 ? forma.moveTo(x, z) : forma.lineTo(x, z)));
    forma.closePath();
    const preench = new Mesh(
      new ShapeGeometry(forma),
      new MeshBasicMaterial({
        color: new Color('#6366f1'),
        transparent: true,
        opacity: 0,
        side: DoubleSide,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    preench.rotation.x = Math.PI / 2;
    const matC = (hex: string) =>
      new LineBasicMaterial({
        color: new Color(hex),
        transparent: true,
        opacity: 0,
        blending: AdditiveBlending,
        depthWrite: false,
      });
    const topo = new LineLoop(
      new BufferGeometry().setFromPoints(losango.map(([x, z]) => ({ x, y: 0, z }) as never)),
      matC('#22d3ee'),
    );
    const chevron = (y: number, hex: string) => {
      const l = new Line(
        new BufferGeometry().setFromPoints([
          { x: -2.9, y, z: 0 } as never,
          { x: 0, y, z: 1.7 } as never,
          { x: 2.9, y, z: 0 } as never,
        ]),
        matC(hex),
      );
      return l;
    };
    const meio = chevron(-0.95, '#818cf8');
    const base = chevron(-1.9, '#e879f9');
    const camadaTopo = new Group();
    camadaTopo.add(preench, topo);
    logo.add(camadaTopo, meio, base);
    const dado = new Mesh(
      new SphereGeometry(0.22, 24, 16),
      new MeshBasicMaterial({ color: new Color('#fbbf24'), transparent: true, opacity: 0 }),
    );
    const halo = new Sprite(
      new SpriteMaterial({
        map: glifo('●', '#fbbf24'),
        transparent: true,
        opacity: 0,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    halo.scale.set(2.2, 1.1, 1);
    dado.add(halo);
    logo.add(dado);
    logo.position.y = 0.9;
    scene.add(logo);

    // ── Anéis com "servidores" e pacotes de dados ────────────────────
    const aneis = new Group();
    const itensAnel: { g: Group; vel: number }[] = [];
    [
      { raio: 6.0, incl: 0.5, vel: 0.35, hex: '#22d3ee' },
      { raio: 6.8, incl: -0.9, vel: -0.26, hex: '#818cf8' },
      { raio: 7.6, incl: 1.35, vel: 0.2, hex: '#e879f9' },
    ].forEach(({ raio, incl, vel, hex }, k) => {
      const g = new Group();
      g.rotation.x = incl;
      g.rotation.z = k * 0.7;
      const toro = new Mesh(
        new TorusGeometry(raio, 0.012, 6, 160),
        new MeshBasicMaterial({
          color: new Color(hex),
          transparent: true,
          opacity: 0.35,
          blending: AdditiveBlending,
          depthWrite: false,
        }),
      );
      g.add(toro);
      const giro = new Group();
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const caixa = new Mesh(
          new BoxGeometry(0.34, 0.2, 0.26),
          new MeshBasicMaterial({
            color: new Color(hex),
            wireframe: true,
            transparent: true,
            opacity: 0.9,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        );
        caixa.position.set(Math.cos(a) * raio, Math.sin(a) * raio, 0);
        caixa.rotation.z = a;
        giro.add(caixa);
      }
      g.add(giro);
      aneis.add(g);
      itensAnel.push({ g: giro, vel });
    });
    aneis.visible = true;
    scene.add(aneis);

    // ── Glifos de tecnologia orbitando ───────────────────────────────
    const glifos = new Group();
    const sprites: { s: Sprite; a: number; y: number; r: number; v: number }[] = [];
    GLIFOS.forEach((t, i) => {
      const s = new Sprite(
        new SpriteMaterial({
          map: glifo(t, CORES[i % CORES.length] ?? '#ffffff'),
          transparent: true,
          opacity: 0,
          blending: AdditiveBlending,
          depthWrite: false,
        }),
      );
      s.scale.set(1.7, 0.85, 1);
      glifos.add(s);
      sprites.push({
        s,
        a: (i / GLIFOS.length) * Math.PI * 2,
        y: (rnd() - 0.5) * 6,
        r: 9.2 + rnd() * 1.4,
        v: 0.12 + rnd() * 0.08,
      });
    });
    scene.add(glifos);

    // ── A placa do logo, que fecha a abertura ─────────────────────────
    const cp = document.createElement('canvas');
    cp.width = 512;
    cp.height = 512;
    const gp = cp.getContext('2d');
    if (gp) {
      gp.beginPath();
      gp.roundRect(16, 16, 480, 480, 110);
      gp.fillStyle = '#08112a';
      gp.fill();
      const grad = gp.createLinearGradient(0, 0, 512, 512);
      grad.addColorStop(0, '#22d3ee');
      grad.addColorStop(0.55, '#6366f1');
      grad.addColorStop(1, '#c026d3');
      gp.lineWidth = 10;
      gp.strokeStyle = grad;
      gp.stroke();
    }
    const texPlaca = new CanvasTexture(cp);
    texPlaca.colorSpace = SRGBColorSpace;
    const placa = new Sprite(
      new SpriteMaterial({
        map: texPlaca,
        transparent: true,
        opacity: 0,
        depthTest: false,
        depthWrite: false,
      }),
    );
    placa.scale.set(9, 9, 1);
    placa.renderOrder = -5;
    scene.add(placa);

    // ── Laço de animação ─────────────────────────────────────────────
    const redimensionar = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.8 ? 72 : 50;
      camera.updateProjectionMatrix();
    };
    redimensionar();
    window.addEventListener('resize', redimensionar);

    let quadro = 0;
    let t0 = 0;
    let parou = false;
    const desenhar = (agora: number) => {
      if (parou) return;
      if (!t0) t0 = agora;
      const t = (agora - t0) / 1000;
      const montar = suave(t / 2.2);
      for (let i = 0; i < N * 3; i++) {
        atual[i] = v(inicio, i) + (v(alvo, i) - v(inicio, i)) * montar;
      }
      geoPontos.getAttribute('position').needsUpdate = true;
      for (let p = 0; p < pares.length; p++) {
        const i = v(pares, p);
        posLinhas[p * 3] = v(atual, i * 3);
        posLinhas[p * 3 + 1] = v(atual, i * 3 + 1);
        posLinhas[p * 3 + 2] = v(atual, i * 3 + 2);
      }
      geoLinhas.getAttribute('position').needsUpdate = true;
      const fim = faixa(t, 3.9, 5.3);
      // em tela estreita (celular em pé) a câmera final recua para o logo caber
      const enquadra = 1.25 * Math.max(1, 0.5 / camera.aspect);
      matPontos.opacity = faixa(t, 0, 0.8) * (1 - 0.45 * faixa(t, 2.0, 3.2)) * (1 - fim);
      matLinhas.opacity = (0.32 - 0.16 * faixa(t, 2.0, 3.2)) * faixa(t, 1.0, 2.4) * (1 - fim);
      rede.rotation.y = t * 0.32 + (1 - montar) * 2.4;
      rede.rotation.x = Math.sin(t * 0.4) * 0.12;

      const apareceLogo = faixa(t, 1.5, 2.6);
      logo.scale.setScalar(0.6 + 1.0 * apareceLogo - 0.45 * fim);
      logo.rotation.y =
        (-t * 0.45 + (1 - apareceLogo) * 1.4) * (1 - fim) + Math.sin(t * 0.8) * 0.05 * fim;
      preench.material.opacity = 0.28 * apareceLogo;
      (topo.material as LineBasicMaterial).opacity = apareceLogo;
      (meio.material as LineBasicMaterial).opacity = faixa(t, 1.8, 2.8);
      (base.material as LineBasicMaterial).opacity = faixa(t, 2.1, 3.0);
      meio.position.y = -0.2 * (1 - faixa(t, 1.8, 2.8));
      // o ponto de dados desce pelas três camadas
      const queda = faixa(t, 2.6, 4.0);
      dado.position.set(0, 0.2 - queda * 2.1 + faixa(t, 4.3, 5.3) * 2.1, 0);
      (dado.material as MeshBasicMaterial).opacity = faixa(t, 2.5, 2.9);
      halo.material.opacity = 0.9 * faixa(t, 2.5, 2.9) * (0.75 + 0.25 * Math.sin(t * 9));
      dado.scale.setScalar(1 + 0.18 * Math.sin(t * 9));

      aneis.rotation.y = t * 0.12;
      const aAneis = faixa(t, 0.6, 1.8);
      aneis.scale.setScalar((0.6 + 0.4 * aAneis) * (1 + 0.6 * fim));
      aneis.children.forEach((g, k) => {
        const m = (g.children[0] as Mesh).material as MeshBasicMaterial;
        m.opacity = 0.4 * aAneis * (1 - fim);
        void k;
      });
      itensAnel.forEach((it) => {
        it.g.rotation.z = t * it.vel;
        it.g.children.forEach((caixa) => {
          ((caixa as Mesh).material as MeshBasicMaterial).opacity = 0.9 * aAneis * (1 - fim);
        });
      });
      sprites.forEach((sp) => {
        const a = sp.a + t * sp.v;
        sp.s.position.set(
          Math.cos(a) * sp.r,
          sp.y + Math.sin(t * 0.7 + sp.a) * 0.4,
          Math.sin(a) * sp.r,
        );
        sp.s.material.opacity = 0.85 * faixa(t, 1.2 + sp.a * 0.15, 2.6 + sp.a * 0.15) * (1 - fim);
      });

      // câmera: aproxima, faz uma pequena órbita e acomoda
      const dolly = suave(t / 3.4);
      const dist = 21 - dolly * 8.5;
      const ang = 0.9 * (1 - dolly) + Math.sin(t * 0.3) * 0.08;
      camera.position.set(
        Math.sin(ang) * dist * (1 - fim),
        (4.2 - dolly * 0.6) * (1 - fim) + 7.2 * enquadra * fim,
        Math.cos(ang) * dist * (1 - fim) + 9.6 * enquadra * fim,
      );
      camera.lookAt(0, (camera.aspect > 1 ? -1.0 : -0.1) * fim, 0);
      // a placa dos três lados fica logo atrás do logo, de frente para a câmera
      const dirX = -camera.position.x;
      const dirY = -camera.position.y;
      const dirZ = -camera.position.z;
      const norma = Math.hypot(dirX, dirY, dirZ) || 1;
      placa.position.set((dirX / norma) * 1.4, (dirY / norma) * 1.4, (dirZ / norma) * 1.4);
      placa.material.opacity = faixa(t, 4.2, 5.3);

      renderer.render(scene, camera);
      if (t >= DURACAO) {
        encerrarRef.current();
        return;
      }
      quadro = requestAnimationFrame(desenhar);
    };
    quadro = requestAnimationFrame(desenhar);

    return () => {
      parou = true;
      cancelAnimationFrame(quadro);
      window.removeEventListener('resize', redimensionar);
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as { map?: CanvasTexture; dispose?: () => void } | undefined;
        mat?.map?.dispose?.();
        mat?.dispose?.();
      });
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const aoTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') encerrarRef.current();
    };
    window.addEventListener('keydown', aoTecla);
    return () => window.removeEventListener('keydown', aoTecla);
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Abertura da TechMaster Academy"
      data-testid="abertura"
      className={`tm-abertura${fase === 'saindo' ? ' tm-abertura-sai' : ''}`}
    >
      <canvas ref={ref} className="tm-abertura-canvas" aria-hidden="true" />
      <div className="tm-abertura-titulo">
        <p className="tm-abertura-nome">
          Tech<span>Master</span> Academy
        </p>
        <p className="tm-abertura-sub">Sistemas de Informação, do básico ao avançado</p>
      </div>
      <button
        type="button"
        className="tm-abertura-pular"
        onClick={(e) => {
          e.stopPropagation();
          encerrar();
        }}
      >
        Pular abertura
      </button>
    </div>
  );
}
