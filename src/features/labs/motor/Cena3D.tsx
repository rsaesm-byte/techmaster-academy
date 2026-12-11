import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BufferGeometry,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  GridHelper,
  Group,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  Sprite,
  SpriteMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { LabDefinicao, Snapshot } from './tipos';

interface Props {
  snap: Snapshot;
  cena: LabDefinicao['cena'];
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
const VERDE = new Color('#16a34a');
const CINZA = new Color('#94a3b8');

/** Posição na tela: d = distância horizontal, f = deslocamento para perto da câmera. */
const pos = (d: number, f: number) => ({
  x: (d + f) / Math.SQRT2,
  z: (-d + f) / Math.SQRT2,
});

function textoQuebrado(
  c: CanvasRenderingContext2D,
  linhas: string[],
  w: number,
  y0: number,
  passo: number,
  fonte: string,
) {
  let tam = 30;
  const med = () => Math.max(...linhas.map((l) => c.measureText(l).width));
  c.font = `${fonte} ${tam}px ui-monospace, monospace`;
  while (med() > w - 36 && tam > 12) {
    tam -= 2;
    c.font = `${fonte} ${tam}px ui-monospace, monospace`;
  }
  linhas.forEach((l, i) => c.fillText(l, w / 2, y0 + i * passo));
}

function criarRotuloLivre(
  linhas: string[],
  largura: number,
  altura: number,
  cor: string,
  borda: string,
) {
  const canvas = document.createElement('canvas');
  canvas.width = largura;
  canvas.height = altura;
  const c = canvas.getContext('2d');
  if (c) {
    c.fillStyle = cor;
    c.strokeStyle = borda;
    c.lineWidth = 6;
    c.beginPath();
    c.roundRect(6, 6, largura - 12, altura - 12, 22);
    c.fill();
    c.stroke();
    c.fillStyle = '#111827';
    c.textAlign = 'center';
    textoQuebrado(c, linhas, largura, altura / 2 - (linhas.length - 1) * 18 + 10, 36, '700');
  }
  const textura = new CanvasTexture(canvas);
  const material = new SpriteMaterial({ map: textura, depthTest: false });
  const sprite = new Sprite(material);
  sprite.renderOrder = 10;
  sprite.scale.set(largura / 100, altura / 100, 1);
  return { sprite, textura, material };
}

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

function faseTexto(f: string) {
  return f === 'inicio'
    ? 'início'
    : f === 'condicao'
      ? 'testando'
      : f === 'corpo'
        ? 'corpo'
        : f === 'incremento'
          ? 'passo'
          : 'fim';
}

export default function Cena3D({
  snap,
  cena,
  reduzirMovimento,
  aoFalhar,
  resetCamera,
  zoom,
}: Props) {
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
      const meio = cena === 'memoria' ? 3.4 : cena === 'pilha' || cena === 'excecao' ? 5.6 : 4.6;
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
      const vars = cena === 'pilha' || cena === 'excecao' ? [] : s.variaveis;
      const nomes = new Set(vars.map((v) => v.nome));
      for (const [nome, it] of itens) {
        if (!nomes.has(nome)) {
          scene.remove(it.grupo);
          it.textura.dispose();
          it.rotulo.material.dispose();
          it.caixa.material.dispose();
          itens.delete(nome);
        }
      }
      const n = vars.length;
      vars.forEach((v, i) => {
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
        // alinhado ao eixo horizontal da tela (a câmera olha na diagonal)
        const p = pos(
          (i - (n - 1) / 2) * 3.1,
          cena === 'memoria'
            ? 0
            : cena === 'condicional'
              ? -3.4
              : cena === 'objetos'
                ? 4.2
                : cena === 'array'
                  ? -3.6
                  : -2.3,
        );
        it.grupo.position.x = p.x;
        it.grupo.position.z = p.z;
        it.alvoY = v.alteradaAgora ? 0.35 : 0;
        it.caixa.material.color.copy(v.alteradaAgora ? AMBAR : AZUL);
        desenharRotulo(it, v.nome, v.valor, v.alteradaAgora);
      });

      reconstruirExtras(s);
      pedirQuadro();
    }

    // ---- elementos extras por tipo de laboratório (decisão, esteira)
    const extras = new Group();
    if (cena === 'pilha' || cena === 'excecao') extras.position.y = -2.6;
    scene.add(extras);
    const descartaveis: { textura: CanvasTexture; material: SpriteMaterial }[] = [];
    const matCache = new Map<string, MeshStandardMaterial>();
    const mat = (cor: Color) => {
      const k = cor.getHexString();
      let m = matCache.get(k);
      if (!m) {
        m = new MeshStandardMaterial({ color: cor, roughness: 0.6 });
        matCache.set(k, m);
      }
      return m;
    };
    const plataformaGeo = new BoxGeometry(2.4, 0.3, 2.0);
    const caixotePequenoGeo = new BoxGeometry(0.85, 0.85, 0.85);
    const arrayGeo = new BoxGeometry(1.2, 1, 1.2);
    const roboGeo = new CylinderGeometry(0.35, 0.45, 0.9, 20);
    function limparExtras() {
      extras.clear();
      for (const l of linhasGeo.splice(0)) {
        l.geo.dispose();
        l.mt.dispose();
      }
      for (const d of descartaveis.splice(0)) {
        d.textura.dispose();
        d.material.dispose();
      }
    }
    function rotulo(
      linhas: string[],
      w: number,
      h: number,
      cor: string,
      borda: string,
      x: number,
      y: number,
      z: number,
    ) {
      const r = criarRotuloLivre(linhas, w, h, cor, borda);
      r.sprite.position.set(x, y, z);
      extras.add(r.sprite);
      descartaveis.push({ textura: r.textura, material: r.material });
    }
    function reconstruirExtras(s: Snapshot) {
      limparExtras();
      if (cena === 'condicional' && s.decisao) {
        const d = s.decisao;
        const n = d.rotulos.length;
        d.rotulos.forEach((r, i) => {
          const escolhido = d.escolhido === i;
          const p = pos((i - (n - 1) / 2) * 3.1, 1.8);
          const base = new Mesh(plataformaGeo, mat(escolhido ? VERDE : CINZA));
          base.position.set(p.x, 0.15, p.z);
          extras.add(base);
          rotulo(
            [
              r,
              escolhido
                ? '✔ executou'
                : d.escolhido === null && d.resultado === null
                  ? ''
                  : 'não executou',
            ],
            320,
            128,
            escolhido ? '#dcfce7' : '#f1f5f9',
            escolhido ? '#15803d' : '#64748b',
            p.x,
            1.25,
            p.z,
          );
        });
        const c = pos(0, 0.1);
        rotulo(
          [d.condicao, d.resultado === null ? '' : d.resultado ? '→ verdadeiro' : '→ falso'],
          380,
          128,
          d.resultado ? '#dcfce7' : '#fee2e2',
          d.resultado ? '#15803d' : '#b91c1c',
          c.x,
          2.6,
          c.z,
        );
      }
      if (cena === 'pilha' || cena === 'excecao') {
        const todos = s.pilha ?? [];
        const MAX = 6;
        const vis = todos.slice(-MAX);
        const ocultos = todos.length - vis.length;
        vis.forEach((q, i) => {
          const y = 0.15 + i * 1.35;
          const base = new Mesh(plataformaGeo, mat(q.ativo ? AMBAR : CINZA));
          base.position.set(0, y, 0);
          extras.add(base);
          const linhasTxt = [
            `${q.nome}(${q.args})`,
            ...(q.vars.length ? [q.vars.map((v) => `${v.nome}=${v.valor}`).join('  ')] : []),
            ...(q.retorno !== null ? [`return ${q.retorno}`] : []),
          ];
          rotulo(
            linhasTxt,
            360,
            40 + linhasTxt.length * 34,
            q.ativo ? '#fef3c7' : '#f1f5f9',
            q.ativo ? '#d97706' : '#64748b',
            0,
            y + 0.75,
            0,
          );
        });
        if (s.excecao) {
          const fase =
            s.excecao.fase === 'capturada'
              ? 'capturada'
              : s.excecao.fase === 'subindo'
                ? 'subindo ↑'
                : 'lançada!';
          rotulo(
            [`⚠ ${s.excecao.tipo}`, s.excecao.mensagem, fase],
            400,
            140,
            s.excecao.fase === 'capturada' ? '#dcfce7' : '#fee2e2',
            s.excecao.fase === 'capturada' ? '#15803d' : '#b91c1c',
            0,
            0.9 + Math.min(vis.length, MAX) * 1.35 + 0.9,
            0,
          );
        }
        if (ocultos > 0)
          rotulo([`… +${ocultos} quadro(s) abaixo`], 330, 60, '#ffffff', '#64748b', 0, -0.6, 0);
      }
      if (cena === 'array') {
        const arr = (s.arrays ?? [])[0];
        if (arr) {
          const n = arr.valores.length;
          arr.valores.forEach((v, i) => {
            const p = pos((i - (n - 1) / 2) * 1.9, 1.6);
            const cor = arr.escrito === i ? VERDE : arr.lidos.includes(i) ? AMBAR : AZUL;
            const alt = 0.35 + Math.min(Math.abs(v), 12) * 0.12;
            const cx = new Mesh(arrayGeo, mat(cor));
            cx.scale.y = alt;
            cx.position.set(p.x, alt / 2, p.z);
            extras.add(cx);
            rotulo([`[${i}]`, String(v)], 150, 100, '#ffffff', '#1d4ed8', p.x, alt + 0.8, p.z);
          });
          const pa = pos(0, 3.4);
          rotulo([`${arr.nome}.length = ${n}`], 360, 64, '#eff6ff', '#1d4ed8', pa.x, 0.6, pa.z);
        }
      }
      if (cena === 'objetos' || cena === 'heranca') {
        const heap = s.heap ?? [];
        const refs = s.refs ?? [];
        const posObj = new Map<number, { x: number; z: number }>();
        heap.forEach((o, i) => {
          const p = pos((i - (heap.length - 1) / 2) * 3.4, -2.6);
          posObj.set(o.id, p);
          const base = new Mesh(
            plataformaGeo,
            mat(o.inalcancavel ? CINZA : o.criadoAgora ? AMBAR : VERDE),
          );
          base.position.set(p.x, 0.15, p.z);
          extras.add(base);
          rotulo(
            [
              `#${o.id} ${(o.cadeia ?? [o.classe]).join(' ▸ ')}`,
              ...(o.inalcancavel ? ['sem referência (elegível p/ GC)'] : []),
              ...o.campos.map(
                (c) =>
                  `${c.alteradoAgora ? '▶ ' : ''}${c.nome}: ${c.valor === null ? 'null' : typeof c.valor === 'string' ? `"${c.valor}"` : String(c.valor)}`,
              ),
            ],
            330,
            90 + (o.campos.length + (o.inalcancavel ? 1 : 0)) * 38,
            o.inalcancavel ? '#e2e8f0' : o.criadoAgora ? '#fef3c7' : '#ffffff',
            o.inalcancavel ? '#64748b' : '#15803d',
            p.x,
            1.5 + o.campos.length * 0.2,
            p.z,
          );
        });
        refs.forEach((r, i) => {
          const p = pos((i - (refs.length - 1) / 2) * 2.6, 2.0);
          const cx = new Mesh(caixotePequenoGeo, mat(r.alteradaAgora ? AMBAR : AZUL));
          cx.position.set(p.x, 0.45, p.z);
          extras.add(cx);
          rotulo(
            [`${r.classe} ${r.nome}`, r.alvo === null ? 'null' : `→ #${r.alvo}`],
            280,
            110,
            '#eff6ff',
            '#1d4ed8',
            p.x,
            1.55,
            p.z,
          );
          const alvo = r.alvo === null ? undefined : posObj.get(r.alvo);
          if (alvo) {
            const geo = new BufferGeometry().setFromPoints([
              new Vector3(p.x, 1.2, p.z),
              new Vector3(alvo.x, 0.4, alvo.z),
            ]);
            const mt = new LineBasicMaterial({ color: r.alteradaAgora ? AMBAR : AZUL });
            extras.add(new Line(geo, mt));
            linhasGeo.push({ geo, mt });
          }
        });
      }
      if (cena === 'heranca' && s.chamada) {
        const c = s.chamada;
        const pb = pos(0, 4.6);
        rotulo(
          [
            `${c.ref}.${c.metodo}()`,
            `variável: ${c.estatico}  |  objeto real: ${c.real}`,
            `executa: ${c.definidoEm}.${c.metodo}()`,
          ],
          460,
          130,
          '#fef3c7',
          '#d97706',
          pb.x,
          0.6,
          pb.z,
        );
      }
      if (cena === 'esteira') {
        const slots = 8;
        const larg = 1.3;
        const f = 1.8;
        const inicio = -((slots - 1) / 2) * larg * Math.SQRT2;
        const faixa = new Mesh(new BoxGeometry(slots * larg * 1.0, 0.18, 1.5), mat(CINZA));
        const pf = pos(0, f);
        faixa.position.set(pf.x, 0.0, pf.z);
        faixa.rotation.y = Math.PI / 4;
        faixa.scale.set(Math.SQRT2, 1, 1);
        extras.add(faixa);
        faixaGeos.push(faixa.geometry);
        const caixas = Math.min(s.iteracoes, slots);
        for (let k = 0; k < caixas; k++) {
          const p = pos(inicio + k * larg * Math.SQRT2, f);
          const c = new Mesh(caixotePequenoGeo, mat(AMBAR));
          c.position.set(p.x, 0.55, p.z);
          extras.add(c);
        }
        const rk = Math.min(s.iteracoes, slots - 1);
        const pr = pos(inicio + rk * larg * Math.SQRT2, f);
        const robo = new Mesh(roboGeo, mat(AZUL));
        robo.position.set(pr.x, 1.5, pr.z);
        extras.add(robo);
        const l = s.laco;
        rotulo(
          [
            `voltas: ${s.iteracoes}${s.iteracoes > slots ? ` (mostrando ${slots})` : ''}`,
            l ? `${faseTexto(l.fase)}: ${l.condicao}` : 'laço ainda não começou',
          ],
          440,
          128,
          '#ffffff',
          '#1e3a8a',
          pf.x,
          3.5,
          pf.z,
        );
      }
    }
    const faixaGeos: BoxGeometry[] = [];
    const linhasGeo: { geo: BufferGeometry; mt: LineBasicMaterial }[] = [];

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
      limparExtras();
      plataformaGeo.dispose();
      caixotePequenoGeo.dispose();
      roboGeo.dispose();
      arrayGeo.dispose();
      faixaGeos.forEach((g) => g.dispose());
      matCache.forEach((m) => m.dispose());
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
  }, [cena]);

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
