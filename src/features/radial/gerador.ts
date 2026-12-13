/** Gerador pseudoaleatório determinístico: a mesma semente desenha sempre a mesma arte. */
export function gerador(semente: string): () => number {
  let h = 2166136261;
  for (const c of semente) h = Math.imul(h ^ (c.codePointAt(0) ?? 0), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
