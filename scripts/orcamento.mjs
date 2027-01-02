// Orçamento de tamanho do site: falha o CI se o JavaScript crescer demais.
// Os limites são em KB depois de gzip (o que o navegador realmente baixa).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const LIMITES = {
  entrada: 190, // index-*.js: tudo que carrega na primeira tela
  pedaco: 60, // qualquer outro pedaço carregado sob demanda
  total: 280, // (subiu de 240 em 2027-01-01, com OK do Rick: o app chegou ao teto de 240 com simulado e novidades) soma do JavaScript do app SEM aulas, Three.js e laboratórios (o que pesa de verdade: tela inicial, trilha, revisão, progresso…)
  labs: 520, // soma dos laboratórios; cada um só é baixado quando o aluno o abre, então o total não é o que a pessoa baixa. A proteção real é o teto por arquivo (pedaco) e o da entrada.
  vitrine: 30, // seletor radial da tela inicial (Vitrine-*): carrega junto com a primeira tela, por isso tem teto próprio e pequeno
  cena3d: 200, // o Three.js (cena3d-*), baixado só quando alguém abre um laboratório 3D
  teoria: 4000, // soma das páginas de teoria (teoria-*): cada uma só é baixada quando a pessoa abre a teoria dessa aula; fora da instalação offline
  conteudo: 1400, // (subiu de 1300 em 2027-01, com OK do Rick: graduação em SI, ~13 KB por disciplina; antes subiu de 700 em 2026-12: cursos de Java, C#, C++, Infraestrutura e explicações extras "Ainda não entendi") soma dos pedaços de aulas (carregados só quando a disciplina é aberta)
};

// Pedaços que pertencem aos laboratórios (cada laboratório é carregado sob demanda).
const ELAB =
  /^(Lab|Player|.+Sim-|Visualizador|LacoGrafico|FaixaExemplos|PainelPassos|derivar|EditorCodigo|useDesafioLab|Cena3D|ExpressaoDemo|Demo|worker|lexer|rodarJs|rede-|usePrefereMenosMovimento|armazenamento)/;

const pasta = 'dist/assets';
const kb = (b) => Math.round((b / 1024) * 10) / 10;
const arquivos = readdirSync(pasta)
  .filter((f) => f.endsWith('.js'))
  .map((f) => ({ nome: f, gz: gzipSync(readFileSync(join(pasta, f)), { level: 9 }).length }))
  .sort((a, b) => b.gz - a.gz);

const problemas = [];
let total = 0;
let conteudo = 0;
let cena3d = 0;
let labs = 0;
let vitrine = 0;
let teoria = 0;
for (const { nome, gz } of arquivos) {
  const eCena = nome.startsWith('cena3d-');
  if (nome.startsWith('teoria-')) teoria += gz;
  else if (nome.startsWith('aulas-')) conteudo += gz;
  else if (nome.startsWith('Vitrine')) vitrine += gz;
  else if (eCena) cena3d += gz;
  else if (ELAB.test(nome)) labs += gz;
  else total += gz;
  const limite = nome.startsWith('index-')
    ? LIMITES.entrada
    : eCena
      ? LIMITES.cena3d
      : LIMITES.pedaco;
  if (kb(gz) > limite) problemas.push(`${nome}: ${kb(gz)} KB (limite ${limite} KB)`);
}
if (kb(total) > LIMITES.total) problemas.push(`app: ${kb(total)} KB (limite ${LIMITES.total} KB)`);
if (kb(vitrine) > LIMITES.vitrine)
  problemas.push(`vitrine: ${kb(vitrine)} KB (limite ${LIMITES.vitrine} KB)`);
if (kb(teoria) > LIMITES.teoria)
  problemas.push(`teoria: ${kb(teoria)} KB (limite ${LIMITES.teoria} KB)`);
if (kb(labs) > LIMITES.labs)
  problemas.push(`laboratórios: ${kb(labs)} KB (limite ${LIMITES.labs} KB)`);

console.log('Maiores arquivos JS (gzip):');
for (const a of arquivos.slice(0, 6))
  console.log(`  ${kb(a.gz).toString().padStart(6)} KB  ${a.nome}`);
console.log(
  `  3D: ${kb(cena3d)} KB; vitrine: ${kb(vitrine)} KB; app: ${kb(total)} KB; labs: ${kb(labs)} KB; aulas: ${kb(conteudo)} KB; teoria: ${kb(teoria)} KB; ${arquivos.length} arquivos`,
);
if (kb(conteudo) > LIMITES.conteudo)
  problemas.push(`aulas: ${kb(conteudo)} KB (limite ${LIMITES.conteudo} KB)`);

if (problemas.length) {
  console.error('\nOrçamento estourado:\n  ' + problemas.join('\n  '));
  process.exit(1);
}
console.log('Orçamento OK.');
