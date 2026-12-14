import {
  BoxGeometry,
  BufferGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  EdgesGeometry,
  Group,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three';

/** Um emblema 3D animado, com a cor e o movimento próprios de uma aba. */
export interface Emblema {
  grupo: Group;
  /** t em segundos; energia vai de 0 (aba em repouso) a 1 (aba aberta). */
  animar: (t: number, energia: number) => void;
  /** Materiais com a opacidade-base, para esmaecer junto com o cartão. */
  materiais: { mat: MeshBasicMaterial | LineBasicMaterial; base: number }[];
  descartar: () => void;
}

interface Construtor {
  grupo: Group;
  materiais: Emblema['materiais'];
  geos: BufferGeometry[];
}

function novo(): Construtor {
  return { grupo: new Group(), materiais: [], geos: [] };
}

function solido(c: Construtor, pai: Object3D, geo: BufferGeometry, cor: string): Group {
  const g = new Group();
  const cc = new Color(cor);
  const m = new MeshBasicMaterial({
    color: cc,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });
  const edges = new EdgesGeometry(geo, 25);
  const lm = new LineBasicMaterial({
    color: cc.clone().lerp(new Color('#1e1b4b'), 0.25),
    transparent: true,
    opacity: 0.95,
  });
  g.add(new Mesh(geo, m), new LineSegments(edges, lm));
  c.geos.push(geo, edges);
  c.materiais.push({ mat: m, base: 0.5 }, { mat: lm, base: 0.95 });
  pai.add(g);
  return g;
}

function linha(c: Construtor, pai: Object3D, pts: Vector3[], cor: string): Line {
  const geo = new BufferGeometry().setFromPoints(pts);
  const mat = new LineBasicMaterial({ color: new Color(cor), transparent: true, opacity: 1 });
  const l = new Line(geo, mat);
  c.geos.push(geo);
  c.materiais.push({ mat, base: 1 });
  pai.add(l);
  return l;
}

function fechar(c: Construtor, animar: Emblema['animar']): Emblema {
  return {
    grupo: c.grupo,
    animar,
    materiais: c.materiais,
    descartar: () => {
      c.geos.forEach((g) => g.dispose());
      c.materiais.forEach((m) => m.mat.dispose());
    },
  };
}

/** Painel: barras de um painel que pulsam sobre uma base que gira. */
function painel(): Emblema {
  const c = novo();
  const base = solido(c, c.grupo, new BoxGeometry(1.0, 0.06, 1.0), '#22d3ee');
  base.position.y = -0.42;
  const barras = [0.35, 0.65, 0.5, 0.85].map((h, i) => {
    const b = solido(c, c.grupo, new BoxGeometry(0.17, 1, 0.17), i % 2 ? '#818cf8' : '#22d3ee');
    b.position.x = -0.33 + i * 0.22;
    return { b, h, i };
  });
  return fechar(c, (t, e) => {
    c.grupo.rotation.y = t * (0.5 + e * 0.9);
    c.grupo.rotation.x = 0.35;
    barras.forEach(({ b, h, i }) => {
      const alt = h * (0.8 + 0.2 * Math.sin(t * 2.2 + i * 1.3) * (0.4 + e));
      b.scale.y = alt;
      b.position.y = -0.4 + alt / 2;
    });
  });
}

/** Trilhas: três camadas empilhadas e um ponto que desce por elas. */
function trilhas(): Emblema {
  const c = novo();
  const cores = ['#22d3ee', '#818cf8', '#e879f9'];
  const camadas = cores.map((cor, i) => {
    const g = solido(c, c.grupo, new CylinderGeometry(0.5, 0.5, 0.05, 4), cor);
    g.rotation.y = Math.PI / 4;
    g.scale.z = 0.6;
    g.position.y = 0.3 - i * 0.3;
    return g;
  });
  const dado = solido(c, c.grupo, new SphereGeometry(0.08, 12, 8), '#fbbf24');
  return fechar(c, (t, e) => {
    c.grupo.rotation.y = t * (0.4 + e * 0.8);
    c.grupo.rotation.x = 0.5;
    camadas.forEach((g, i) => {
      g.position.y = 0.3 - i * (0.3 + 0.06 * Math.sin(t * 1.6 + i) * (0.3 + e));
    });
    const k = (t * (0.35 + e * 0.35)) % 1;
    dado.position.set(0, 0.5 - k * 1.0, 0);
  });
}

/** Revisão: duas setas em círculo que se perseguem. */
function revisao(): Emblema {
  const c = novo();
  const aneis = new Group();
  c.grupo.add(aneis);
  [0, Math.PI].forEach((fase, i) => {
    const arco = new Group();
    arco.rotation.z = fase;
    solido(
      c,
      arco,
      new TorusGeometry(0.42, 0.045, 8, 28, Math.PI * 0.85),
      i ? '#e879f9' : '#22d3ee',
    );
    const ponta = solido(c, arco, new ConeGeometry(0.12, 0.26, 10), i ? '#e879f9' : '#22d3ee');
    const a = Math.PI * 0.85;
    ponta.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0);
    ponta.rotation.z = a - Math.PI / 2 + Math.PI;
    aneis.add(arco);
  });
  return fechar(c, (t, e) => {
    aneis.rotation.z = -t * (0.9 + e * 1.6);
    c.grupo.rotation.y = Math.sin(t * 0.8) * 0.7;
    c.grupo.rotation.x = 0.3;
  });
}

/** Meu progresso: degraus que sobem em sequência, em laço. */
function progresso(): Emblema {
  const c = novo();
  const degraus = [0, 1, 2, 3].map((i) => {
    const g = solido(
      c,
      c.grupo,
      new BoxGeometry(0.2, 1, 0.2),
      ['#22d3ee', '#38bdf8', '#818cf8', '#e879f9'][i] ?? '#22d3ee',
    );
    g.position.x = -0.36 + i * 0.24;
    return g;
  });
  const seta = linha(
    c,
    c.grupo,
    [new Vector3(-0.5, -0.45, 0.2), new Vector3(0.5, 0.45, 0.2)],
    '#fbbf24',
  );
  return fechar(c, (t, e) => {
    c.grupo.rotation.y = Math.sin(t * 0.7) * 0.8;
    c.grupo.rotation.x = 0.25;
    const ciclo = (t * (0.3 + e * 0.25)) % 1.4;
    degraus.forEach((g, i) => {
      const alvo = 0.25 + i * 0.22;
      const k = Math.min(1, Math.max(0, ciclo * 2 - i * 0.35));
      const alt = Math.max(0.04, alvo * k * k * (3 - 2 * k));
      g.scale.y = alt;
      g.position.y = -0.45 + alt / 2;
    });
    seta.visible = ciclo > 1.0;
  });
}

/** Laboratórios: frasco com bolhas que sobem. */
function labs(): Emblema {
  const c = novo();
  const corpo = solido(c, c.grupo, new ConeGeometry(0.42, 0.7, 14, 1, true), '#22d3ee');
  corpo.position.y = -0.18;
  const gargalo = solido(c, c.grupo, new CylinderGeometry(0.1, 0.1, 0.38, 10, 1, true), '#22d3ee');
  gargalo.position.y = 0.36;
  const liquido = solido(c, c.grupo, new ConeGeometry(0.3, 0.32, 14), '#e879f9');
  liquido.position.y = -0.3;
  const bolhas = [0, 1, 2, 3].map((i) => {
    const b = solido(c, c.grupo, new SphereGeometry(0.055 + i * 0.01, 8, 6), '#a5f3fc');
    return { b, i };
  });
  return fechar(c, (t, e) => {
    c.grupo.rotation.y = t * (0.6 + e * 1.0);
    c.grupo.rotation.z = Math.sin(t * 1.4) * 0.08 * (0.4 + e);
    bolhas.forEach(({ b, i }) => {
      const k = (t * (0.35 + e * 0.35) + i * 0.27) % 1;
      b.position.set(Math.sin(k * 7 + i) * 0.1, -0.2 + k * 0.85, Math.cos(k * 7 + i) * 0.1);
      b.scale.setScalar(1 - k * 0.6);
    });
  });
}

/** Glossário: livro que abre e vira uma página. */
function glossario(): Emblema {
  const c = novo();
  const capaE = new Group();
  const capaD = new Group();
  solido(c, capaE, new BoxGeometry(0.5, 0.05, 0.72), '#818cf8').position.x = -0.25;
  solido(c, capaD, new BoxGeometry(0.5, 0.05, 0.72), '#818cf8').position.x = 0.25;
  const pagina = new Group();
  solido(c, pagina, new BoxGeometry(0.46, 0.012, 0.66), '#a5f3fc').position.x = 0.23;
  c.grupo.add(capaE, capaD, pagina);
  return fechar(c, (t, e) => {
    c.grupo.rotation.x = 0.55;
    c.grupo.rotation.y = Math.sin(t * 0.6) * 0.5;
    const abre = 0.35 + 0.1 * Math.sin(t * 1.2);
    capaE.rotation.z = -abre;
    capaD.rotation.z = abre;
    const k = (t * (0.4 + e * 0.5)) % 1;
    pagina.rotation.z = abre - k * (Math.PI - 2 * abre) * suave(k);
    pagina.position.y = 0.03 + Math.sin(k * Math.PI) * 0.18;
  });
}
const suave = (x: number) => x * x * (3 - 2 * x);

/** Configurações: duas engrenagens que giram uma contra a outra. */
function engrenagem(c: Construtor, pai: Object3D, cor: string, dentes: number, raio: number) {
  const g = new Group();
  const aro = solido(c, g, new TorusGeometry(raio, 0.07, 6, 24), cor);
  aro.rotation.x = 0;
  for (let i = 0; i < dentes; i++) {
    const a = (i / dentes) * Math.PI * 2;
    const d = solido(c, g, new BoxGeometry(0.13, 0.17, 0.16), cor);
    d.position.set(Math.cos(a) * (raio + 0.1), Math.sin(a) * (raio + 0.1), 0);
    d.rotation.z = a;
  }
  pai.add(g);
  return g;
}
function config(): Emblema {
  const c = novo();
  const a = engrenagem(c, c.grupo, '#22d3ee', 8, 0.26);
  const b = engrenagem(c, c.grupo, '#e879f9', 6, 0.19);
  a.position.set(-0.22, 0.12, 0);
  b.position.set(0.2, -0.2, 0);
  return fechar(c, (t, e) => {
    const v = t * (0.7 + e * 1.4);
    a.rotation.z = v;
    b.rotation.z = -v * (8 / 6) + 0.3;
    c.grupo.rotation.y = Math.sin(t * 0.7) * 0.6;
    c.grupo.rotation.x = 0.2;
  });
}

/** Onde parei: uma bandeira que tremula num mastro. */
function ondeParei(): Emblema {
  const c = novo();
  const mastro = solido(c, c.grupo, new CylinderGeometry(0.04, 0.04, 1.1, 8), '#22d3ee');
  mastro.position.set(-0.3, 0, 0);
  const bandeira = solido(c, c.grupo, new ConeGeometry(0.3, 0.7, 3), '#e879f9');
  bandeira.rotation.z = -Math.PI / 2;
  bandeira.position.set(0.05, 0.28, 0);
  const base = solido(c, c.grupo, new CylinderGeometry(0.28, 0.32, 0.06, 12), '#818cf8');
  base.position.set(-0.3, -0.58, 0);
  return fechar(c, (t, e) => {
    c.grupo.rotation.y = Math.sin(t * (0.8 + e)) * 0.9;
    c.grupo.rotation.x = 0.2;
    bandeira.scale.y = 1 + 0.12 * Math.sin(t * 5);
    bandeira.position.y = 0.28 + 0.03 * Math.sin(t * 3);
  });
}

/** Emblema genérico, usado se uma aba nova ainda não tiver o seu. */
function generico(): Emblema {
  const c = novo();
  const o = solido(c, c.grupo, new SphereGeometry(0.4, 8, 6), '#818cf8');
  return fechar(c, (t) => {
    o.rotation.y = t;
    o.rotation.x = 0.4;
  });
}

const FABRICAS: Record<string, () => Emblema> = {
  '/': painel,
  '/escolas': trilhas,
  '/revisao': revisao,
  '/onde-parei': ondeParei,
  '/progresso': progresso,
  '/labs': labs,
  '/glossario': glossario,
  '/configuracoes': config,
};

export function criarEmblema(chave: string): Emblema {
  return (FABRICAS[chave] ?? generico)();
}
