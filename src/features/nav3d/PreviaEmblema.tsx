import { useEffect, useRef } from 'react';
import { Color, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { criarEmblema } from './emblemas';

const TAM = 96;

/** Mostra o emblema 3D animado de uma aba (pequeno, transparente, só decorativo). */
export default function PreviaEmblema({ chave }: { chave: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(TAM, TAM, false);
    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, 3.4);
    const emblema = criarEmblema(chave);
    scene.add(emblema.grupo);
    const inicio = performance.now();
    let quadro = 0;
    const volta = () => {
      emblema.animar((performance.now() - inicio) / 1000, 1);
      renderer.render(scene, camera);
      quadro = requestAnimationFrame(volta);
    };
    volta();
    return () => {
      cancelAnimationFrame(quadro);
      emblema.descartar();
      renderer.dispose();
    };
  }, [chave]);
  return (
    <canvas
      ref={ref}
      width={TAM}
      height={TAM}
      aria-hidden="true"
      style={{ width: TAM, height: TAM }}
    />
  );
}
