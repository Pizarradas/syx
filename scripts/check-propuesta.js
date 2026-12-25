#!/usr/bin/env node
/**
 * SYX — Prueba de la vía de propuesta
 * ───────────────────────────────────
 * Ejercita `scripts/propose.js` de verdad: escribe un token, compila, valida,
 * crea la rama y comprueba el resultado.
 *
 * POR QUÉ EN UNA COPIA Y NO AQUÍ
 * Porque la vía de propuesta crea ramas y commits. Una prueba que hace eso en
 * el repositorio real deja rastro cuando pasa y escombros cuando falla, y la
 * primera vez que alguien la ejecute con trabajo a medias se lo llevará por
 * delante. Se copia el árbol de trabajo tal cual está —no el HEAD, para que la
 * prueba mida el código que hay en el disco— a un repositorio nuevo en /tmp.
 *
 * QUÉ SE COMPRUEBA, EN ORDEN DE IMPORTANCIA
 *   1. Que se NIEGA donde debe: primitivos, semánticos, colores a pelo, tokens
 *      que ya existen, familias inventadas, árbol sucio. Un permiso mal dado no
 *      avisa; hay que ir a buscarlo.
 *   2. Que acierta el destino SIN que nadie se lo diga, que es el criterio del
 *      paso 2.1.
 *   3. Que lo que deja detrás está verde y es revisable.
 *   4. Que `files`, la vía para componentes y utilidades, se niega fuera de
 *      `pr` sin tocar el trabajo del agente, y que dentro de `pr` deja la
 *      misma rama con evidencia que `token`.
 *   5. Que la rama llega con los derivados al día (Figma, contratos, la
 *      referencia de docs.html) y que lo regenerado antes de tiempo no la
 *      bloquea, pero lo escrito a mano fuera de lo declarado sí.
 *
 * Uso: node scripts/check-propuesta.js   ·   npm run check:propuesta
 */

'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'syx-propuesta-'));

console.log('\n── VÍA DE PROPUESTA ────────────────────────────────────────────\n');

// ─── Copia de trabajo aislada ────────────────────────────────────────────────
try {
  // Sin shell: una ruta con `$` o comillas no se interpreta.
  const fuera = ['.git', 'node_modules', 'contracts/dtcg', 'contracts/propuestas'].map((d) => path.join(ROOT, d));
  fs.cpSync(ROOT, tmp, { recursive: true, verbatimSymlinks: true, filter: (o) => !fuera.includes(o) });
  // node_modules por enlace: la copia necesita sass y no merece la pena
  // duplicar 39 MB para una prueba.
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(tmp, 'node_modules'), 'dir');
  const g = (...a) => execFileSync('git', a, { cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  g('init', '-q', '-b', 'principal');
  g('config', 'user.email', 'prueba@syx.local');
  g('config', 'user.name', 'Prueba SYX');
  g('add', '-A');
  g('commit', '-q', '-m', 'estado de partida');
  console.log(`   copia aislada en ${tmp}\n`);
} catch (e) {
  console.log(`❌ No se pudo preparar la copia: ${e.message}\n`);
  process.exit(1);
}

// `propose.js` en la copia. Devuelve { code, salida } en vez de lanzar: aquí el
// código de salida distinto de cero es un resultado esperado casi siempre.
function proponer(...args) {
  try {
    const salida = execFileSync(process.execPath, [path.join(tmp, 'scripts', 'propose.js'), ...args], {
      cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    });
    return { code: 0, salida };
  } catch (e) {
    return { code: e.status ?? 1, salida: (e.stdout || '') + (e.stderr || '') };
  }
}
const enCopia = (...a) => execFileSync('git', a, { cwd: tmp, encoding: 'utf8' }).trim();

const casos = [];
const comprobar = (nombre, fn) => casos.push({ nombre, fn });
const contiene = (texto, trozo, que) => {
  if (!texto.includes(trozo)) throw new Error(`${que}\n     esperaba encontrar: ${trozo}\n     dijo: ${texto.trim().split('\n').slice(-4).join(' / ')}`);
};

/**
 * Una negativa que además NO deja rastro.
 *
 * Las dos mitades importan por igual. La primera vez que corrió esta prueba, un
 * caso se coló y escribió el token; los cuatro siguientes vieron un mundo en el
 * que ese token ya existía y fallaron por la razón equivocada, tapando la
 * causa. Comprobar el árbol después de cada negativa convierte «se escribió
 * algo antes de negarse» en un fallo con nombre, y aísla los casos entre sí.
 */
function negar(args, esperado, que) {
  const r = proponer(...args);
  if (r.code === 0) throw new Error(`lo aceptó:\n     ${r.salida.trim().split('\n').slice(-4).join('\n     ')}`);
  contiene(r.salida, esperado, que);
  const rastro = execFileSync('git', ['status', '--porcelain'], { cwd: tmp, encoding: 'utf8' }).trim();
  if (rastro) {
    execFileSync('bash', ['-c', `cd "${tmp}" && git checkout -- . && git clean -qfd`]);
    throw new Error(`se negó, pero dejó cambios en el árbol:\n     ${rastro.split('\n').slice(0, 4).join('\n     ')}`);
  }
}

// ─── 1. Las negativas ────────────────────────────────────────────────────────

comprobar('niega un primitivo y explica de quién es la decisión', () => {
  negar(['token', '--name', '--primitive-color-blue-999', '--value', 'oklch(0.2 0.1 260)'],
    'Solo humano', 'no nombra el nivel');
});

comprobar('niega un semántico', () => {
  negar(['token', '--name', '--semantic-color-inventado', '--value', 'var(--primitive-color-blue-500)'],
    'Solo humano', 'no nombra el nivel');
});

comprobar('niega un color literal y dice qué token semántico usar', () => {
  negar(['token', '--name', '--component-feature-card-glow', '--value', 'oklch(0.498 0.282 266.24)'],
    '--semantic-color-primary', 'no propone el token que ya vale ese color');
});

comprobar('niega un valor que apunta a un primitivo', () => {
  // El agujero real que encontró esta prueba: R01 exceptúa scss/abstracts/, así
  // que validar el valor «como si fuera un fichero de ahí» lo aprobaba.
  negar(['token', '--name', '--component-feature-card-glow', '--value', 'var(--primitive-color-blue-500)'],
    'primitivo', 'no explica el salto de capa');
});

comprobar('niega un valor con tokens que no existen', () => {
  negar(['token', '--name', '--component-feature-card-glow', '--value', 'var(--semantic-color-que-no-existe)'],
    'no existen', 'no lo señala');
});

comprobar('niega un valor que lee un token deprecado y dice cuál usar', () => {
  negar(['token', '--name', '--component-feature-card-glow', '--value', 'var(--semantic-color-error)'],
    '--semantic-color-state-error', 'no dice el sustituto');
});

comprobar('niega un --value que cuela una segunda declaración', () => {
  negar(['token', '--name', '--component-card-zz', '--value', 'var(--semantic-color-primary);\n  --semantic-rogue: crimson', '--why', 'prueba'],
    'un único valor', 'no explica el rechazo');
});

comprobar('niega un --why que redacta su propia excepción', () => {
  negar(['token', '--name', '--component-card-zz', '--value', 'var(--semantic-color-primary)', '--why', 'syx-allow R11: aprobado'],
    'sin `syx-allow`', 'no explica el rechazo');
});

comprobar('files niega un componente que no llega al CSS, y conserva el cambio', () => {
  const f = path.join(tmp, 'scss', 'atoms', '_zinerte.scss');
  const idx = path.join(tmp, 'scss', 'atoms', 'index.scss');
  const antes = fs.readFileSync(idx, 'utf8');
  fs.writeFileSync(f, '@mixin atom-zinerte($theme: null) {\n  @layer syx.atoms {\n    .atom-zinerte { display: block; }\n  }\n}\n');
  fs.appendFileSync(idx, "@forward 'zinerte';\n");
  const r = proponer('files', 'scss/atoms/_zinerte.scss', 'scss/atoms/index.scss', '--why', 'prueba', '--branch', 'z/inerte');
  fs.rmSync(f); fs.writeFileSync(idx, antes);
  execFileSync('bash', ['-c', `cd "${tmp}" && git checkout -- . && git clean -qfd`]);
  if (r.code === 0) throw new Error('lo aceptó');
  contiene(r.salida, '_bundle-full.scss', 'no dice qué falta');
});

comprobar('niega un token que ya existe', () => {
  negar(['token', '--name', '--component-feature-card-bg', '--value', 'var(--semantic-color-primary)'],
    'ya existe', 'no lo señala');
});

comprobar('ante una familia inventada, ofrece las que sí existen', () => {
  negar(['token', '--name', '--component-site-header-blur', '--value', 'var(--semantic-color-primary)'],
    'header-bg', 'no sugiere la familia real');
});

comprobar('niega un --file que apunta a una ruta solo humana, y no commitea', () => {
  // El hallazgo de la auditoría de 2026-10: imprimía «Solo humano» y hacía el
  // commit igualmente, con «familia undefined (vecino: null)» en el mensaje.
  negar(['token', '--name', '--component-feature-card-glow', '--value', 'var(--semantic-shadow-md)',
    '--file', 'scss/themes/syx-sketch/_theme.scss'], 'Solo humano', 'no nombra el nivel del destino');
  const rama = enCopia('rev-parse', '--abbrev-ref', 'HEAD');
  if (rama !== 'principal') throw new Error(`creó la rama ${rama}`);
});

comprobar('niega un --file disfrazado con `..` que acaba en un tema', () => {
  negar(['token', '--name', '--component-feature-card-glow', '--value', 'var(--semantic-shadow-md)',
    '--file', 'scss/abstracts/tokens/components/../../../themes/syx-sketch/_theme.scss'], 'scss/themes/syx-sketch/_theme.scss',
  'no resuelve la ruta antes de clasificarla');
});

comprobar('se niega a proponer sobre un árbol sucio', () => {
  fs.appendFileSync(path.join(tmp, 'CHANGELOG.md'), '\n<!-- trabajo a medias -->\n');
  const r = proponer('token', '--name', '--component-feature-card-glow', '--value', 'var(--semantic-shadow-md)');
  if (r.code === 0) throw new Error('lo aceptó con el árbol sucio: arrastraría trabajo ajeno');
  contiene(r.salida, 'sin commitear', 'no explica por qué');
  execFileSync('git', ['checkout', '--', 'CHANGELOG.md'], { cwd: tmp });
});

// ─── 2. La clasificación ─────────────────────────────────────────────────────

comprobar('classify da el veredicto del conjunto, no del primero', () => {
  const r = proponer('classify', 'CHANGELOG.md', 'scss/abstracts/tokens/primitives/_colors.scss');
  if (r.code !== 0) throw new Error('falló');
  contiene(r.salida, 'SOLO HUMANO', 'no manda el fichero más restrictivo');
});

comprobar('los guardianes y el propio contrato son solo humanos', () => {
  const r = proponer('classify', 'scripts/syx-validate.js', 'contracts/trust.json', 'contracts/rules.json');
  contiene(r.salida, 'SOLO HUMANO', 'un agente podría reescribir a quien le juzga');
});

// ─── 3. La propuesta buena ───────────────────────────────────────────────────

let ramaCreada = null;

comprobar('acepta un token de componente y deduce el fichero sin que se lo digan', () => {
  const r = proponer(
    'token',
    '--name', '--component-feature-card-glow',
    '--value', 'var(--semantic-shadow-md)',
    '--why', 'Realce opcional para la tarjeta destacada de la home'
  );
  if (r.code !== 0) throw new Error(`no la aceptó:\n     ${r.salida.trim().split('\n').slice(-8).join('\n     ')}`);
  contiene(r.salida, '_cards.scss', 'no acertó el fichero');
  contiene(r.salida, 'feature-card', 'no explica de qué familia lo dedujo');
  ramaCreada = 'syx/token-component-feature-card-glow';
});

comprobar('la rama existe, con un solo commit por delante', () => {
  const actual = enCopia('rev-parse', '--abbrev-ref', 'HEAD');
  if (actual !== ramaCreada) throw new Error(`la rama activa es ${actual}`);
  const n = enCopia('rev-list', '--count', 'principal..HEAD');
  if (n !== '1') throw new Error(`${n} commits, esperaba 1`);
});

comprobar('el token llegó al SCSS, al CSS compilado y al snapshot', () => {
  const scss = fs.readFileSync(path.join(tmp, 'scss/abstracts/tokens/components/_cards.scss'), 'utf8');
  if (!scss.includes('--component-feature-card-glow')) throw new Error('no está en el SCSS');
  if (!/--component-feature-card-glow:.*\n/.test(scss)) throw new Error('mal escrito');
  const css = fs.readFileSync(path.join(tmp, 'css/styles-theme-syx-sketch.css'), 'utf8');
  if (!css.includes('--component-feature-card-glow')) throw new Error('no está en el CSS compilado');
  const snap = JSON.parse(fs.readFileSync(path.join(tmp, 'contracts/resolved-tokens.json'), 'utf8'));
  const valor = { ...snap.base, ...snap.themes['syx-sketch'].light }['--component-feature-card-glow'];
  if (!valor) throw new Error('no está en el snapshot resuelto');
});

comprobar('quedó junto a su familia, no al final del fichero', () => {
  const lineas = fs.readFileSync(path.join(tmp, 'scss/abstracts/tokens/components/_cards.scss'), 'utf8').split('\n');
  const i = lineas.findIndex((l) => l.includes('--component-feature-card-glow:'));
  const siguiente = lineas.slice(i + 1).find((l) => /--component-[a-z0-9-]+:/.test(l));
  const anterior = [...lineas.slice(0, i)].reverse().find((l) => /--component-[a-z0-9-]+:/.test(l));
  if (!anterior || !anterior.includes('--component-feature-card-')) throw new Error(`el de arriba es ${anterior?.trim()}`);
  if (siguiente && siguiente.includes('--component-feature-card-')) {
    throw new Error('quedó en mitad del bloque en vez de al final');
  }
});

comprobar('la evidencia existe y trae el veredicto del validador', () => {
  const f = path.join(tmp, 'contracts/propuestas/component-feature-card-glow.md');
  if (!fs.existsSync(f)) throw new Error('no se escribió');
  const t = fs.readFileSync(f, 'utf8');
  for (const trozo of ['--component-feature-card-glow', '_cards.scss', 'Vía propuesta', 'Realce opcional', 'Qué revisar']) {
    contiene(t, trozo, `la evidencia no menciona ${trozo}`);
  }
  if (!/PASSED|✅/.test(t)) throw new Error('la evidencia no incluye un veredicto del validador');
});

comprobar('la validación de la rama está de verdad en verde', () => {
  const salida = execFileSync(process.execPath, ['scripts/syx-validate.js'], { cwd: tmp, encoding: 'utf8' });
  if (!/PASSED/.test(salida)) throw new Error('el validador no pasa sobre la rama creada');
});

comprobar('no se ha hecho push a ningún sitio', () => {
  const remotos = execFileSync('git', ['remote'], { cwd: tmp, encoding: 'utf8' }).trim();
  if (remotos) throw new Error(`la copia tiene remotos configurados: ${remotos}`);
  const salida = enCopia('log', '-1', '--format=%s');
  if (!salida.includes('--component-feature-card-glow')) throw new Error('el commit no es el esperado');
});

// ─── 4. La vía `files` ───────────────────────────────────────────────────────
// Va después de la propuesta de token a propósito: parte de la rama que dejó,
// que es también un árbol limpio y verde.

/** Una negativa de `files`: el cambio del agente sigue ahí, y nada más. */
function negarFiles(args, esperado, que, propios) {
  const antes = enCopia('rev-parse', 'HEAD');
  const r = proponer('files', ...args);
  try {
    if (r.code === 0) throw new Error(`lo aceptó:\n     ${r.salida.trim().split('\n').slice(-4).join('\n     ')}`);
    contiene(r.salida, esperado, que);
    if (enCopia('rev-parse', 'HEAD') !== antes) throw new Error('se negó, pero commiteó');
    const rastro = execFileSync('git', ['status', '--porcelain'], { cwd: tmp, encoding: 'utf8' })
      .split('\n').filter(Boolean).map((l) => l.slice(3));
    const extra = rastro.filter((x) => !propios.includes(x));
    if (extra.length) throw new Error(`se negó, pero dejó más cambios que los del agente: ${extra.join(', ')}`);
    const faltan = propios.filter((x) => !rastro.includes(x));
    if (faltan.length) throw new Error(`se negó y se llevó por delante el trabajo del agente: ${faltan.join(', ')}`);
  } finally {
    execFileSync('bash', ['-c', `cd "${tmp}" && git checkout -- . && git clean -qfd`]);
  }
}

const TEMA = 'scss/themes/syx-sketch/_theme.scss';
const PILL = 'scss/atoms/_pill.scss';

comprobar('files niega una ruta solo humana y deja el cambio del agente intacto', () => {
  fs.appendFileSync(path.join(tmp, TEMA), '\n// cambio de prueba\n');
  negarFiles([TEMA, '--why', 'Prueba'], 'Solo humano', 'no nombra el nivel', [TEMA]);
});

comprobar('files niega si una sola de las rutas es humana, aunque las demás sean pr', () => {
  fs.appendFileSync(path.join(tmp, TEMA), '\n// cambio de prueba\n');
  fs.appendFileSync(path.join(tmp, PILL), '\n// cambio de prueba\n');
  negarFiles([PILL, TEMA, '--why', 'Prueba'], TEMA, 'no señala la ruta humana', [PILL, TEMA]);
});

comprobar('files niega si hay cambios fuera de las rutas declaradas', () => {
  fs.appendFileSync(path.join(tmp, PILL), '\n// cambio de prueba\n');
  fs.appendFileSync(path.join(tmp, 'scss/atoms/_btn.scss'), '\n// trabajo a medias\n');
  negarFiles([PILL, '--why', 'Prueba'], 'scss/atoms/_btn.scss', 'no señala lo ajeno', [PILL, 'scss/atoms/_btn.scss']);
});

let ramaFiles = null;
let antesDeFiles = null;

comprobar('files propone un componente en rutas pr: compila, valida, rama y commit', () => {
  const scss = fs.readFileSync(path.join(tmp, PILL), 'utf8');
  // El fichero puede tener finales de línea CRLF: se respeta el que tenga.
  const fl = scss.includes('\r\n') ? '\r\n' : '\n';
  const ancla = '      // --secondary' + fl;
  if (!scss.includes(ancla)) throw new Error('la prueba no encuentra dónde insertar en _pill.scss');
  fs.writeFileSync(path.join(tmp, PILL), scss.replace(ancla,
    ['      // --prueba', '      &--prueba {', '        color: var(--component-pill-primary-color);', '      }', '', ''].join(fl) + ancla));
  antesDeFiles = enCopia('rev-parse', 'HEAD');
  const r = proponer('files', PILL, '--why', 'Variante de prueba para la píldora');
  if (r.code !== 0) throw new Error(`no la aceptó:\n     ${r.salida.trim().split('\n').slice(-10).join('\n     ')}`);
  ramaFiles = 'syx/propuesta-variante-de-prueba-para-la-pildora';
  const actual = enCopia('rev-parse', '--abbrev-ref', 'HEAD');
  if (actual !== ramaFiles) throw new Error(`la rama activa es ${actual}`);
  if (enCopia('rev-list', '--count', `${antesDeFiles}..HEAD`) !== '1') throw new Error('no es un solo commit');
  if (enCopia('status', '--porcelain')) throw new Error('dejó el árbol sucio');
});

comprobar('el commit de files lleva el cambio, lo compilado y la evidencia', () => {
  const tocados = enCopia('diff', '--name-only', `${antesDeFiles}..HEAD`).split('\n');
  for (const f of [PILL, 'css/styles-theme-syx-sketch.css', 'component-registry.json']) {
    if (!tocados.includes(f)) throw new Error(`el commit no incluye ${f}: ${tocados.join(', ')}`);
  }
  const ev = tocados.find((f) => f.startsWith('contracts/propuestas/'));
  if (!ev) throw new Error('sin evidencia en contracts/propuestas/');
  const t = fs.readFileSync(path.join(tmp, ev), 'utf8');
  for (const trozo of [PILL, 'Vía propuesta', 'Variante de prueba']) contiene(t, trozo, `la evidencia no menciona ${trozo}`);
  if (!/PASSED|✅/.test(t)) throw new Error('la evidencia no incluye un veredicto del validador');
  const css = fs.readFileSync(path.join(tmp, 'css/styles-theme-syx-sketch.css'), 'utf8');
  if (!css.includes('atom-pill--prueba')) throw new Error('la variante no llegó al CSS compilado');
  const msg = enCopia('log', '-1', '--format=%B');
  if (/undefined|null/.test(msg)) throw new Error(`el mensaje tiene huecos sin rellenar:\n${msg}`);
});

// ─── 5. Los derivados (fricción 8) ───────────────────────────────────────────
// Una propuesta de componente regenera la exportación a Figma, los contratos
// de syx-validate y la referencia de docs.html, y la rama tiene que pasar sus
// guardianes. Lo que el agente regeneró ANTES no la bloquea; lo que escribió a
// mano fuera de lo declarado, sí.

const enTmp = (...a) => execFileSync(process.execPath, a, { cwd: tmp, encoding: 'utf8' });

comprobar('la rama de files pasa check:figma, check:contratos y check:docs-componentes', () => {
  for (const a of [['scripts/export-figma.js', '--check'], ['scripts/syx-validate.js', '--check'], ['scripts/build-docs-componentes.js', '--check']]) {
    try { enTmp(...a); } catch (e) { throw new Error(`${a.join(' ')} falla en la rama:\n     ${(e.stdout || e.message).toString().trim().split('\n').slice(-3).join('\n     ')}`); }
  }
  const ev = enCopia('diff', '--name-only', `${antesDeFiles}..HEAD`).split('\n').find((f) => f.startsWith('contracts/propuestas/'));
  contiene(fs.readFileSync(path.join(tmp, ev), 'utf8'), 'check:figma', 'la evidencia no trae los guardianes de los derivados');
});

const DOCS = 'docs.html';
const FIGMA = 'contracts/figma/syx-sketch.figma.json';
/** Mete una línea DENTRO de la referencia generada de docs.html. */
const tocarSeccionGenerada = () => {
  const f = path.join(tmp, DOCS);
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(<!-- syx:ref:inicio[^>]*-->)/, '$1\n<!-- regenerado a destiempo -->'));
};

comprobar('files niega docs.html tocado a mano fuera de la referencia generada, sin declararlo', () => {
  fs.appendFileSync(path.join(tmp, PILL), '\n// cambio de prueba\n');
  fs.appendFileSync(path.join(tmp, DOCS), '\n<!-- prosa escrita a mano -->\n');
  negarFiles([PILL, '--why', 'Prueba'], DOCS, 'no señala docs.html como ajeno', [PILL, DOCS]);
});

comprobar('files niega un fichero nuevo en contracts/figma/: un derivado nuevo no lo regenera nadie', () => {
  fs.appendFileSync(path.join(tmp, PILL), '\n// cambio de prueba\n');
  fs.writeFileSync(path.join(tmp, 'contracts/figma/intruso.figma.json'), '{}\n');
  negarFiles([PILL, '--why', 'Prueba'], 'contracts/figma/intruso.figma.json', 'no señala el fichero nuevo', [PILL, 'contracts/figma/intruso.figma.json']);
});

comprobar('files acepta derivados regenerados antes de tiempo y los deja como salen de compilar', () => {
  const BTN = 'scss/atoms/_btn.scss';
  fs.appendFileSync(path.join(tmp, BTN), '\n// comentario de prueba\n');
  fs.appendFileSync(path.join(tmp, FIGMA), '\n');
  tocarSeccionGenerada();
  const antes = enCopia('rev-parse', 'HEAD');
  const r = proponer('files', BTN, '--why', 'Comentario de prueba en el boton', '--branch', 'syx/propuesta-derivados');
  if (r.code !== 0) throw new Error(`no la aceptó:\n     ${r.salida.trim().split('\n').slice(-8).join('\n     ')}`);
  if (enCopia('status', '--porcelain')) throw new Error('dejó el árbol sucio');
  const tocados = enCopia('diff', '--name-only', `${antes}..HEAD`).split('\n');
  if (!tocados.includes(BTN)) throw new Error(`el commit no incluye ${BTN}`);
  for (const f of [FIGMA, DOCS]) if (tocados.includes(f)) throw new Error(`${f} entró en el commit con lo que el agente le había puesto`);
});

(async () => {
  let fallos = 0;
  for (const c of casos) {
    try {
      await c.fn();
      console.log(`✅ ${c.nombre}`);
    } catch (e) {
      fallos++;
      console.log(`❌ ${c.nombre}\n     ${e.message}`);
    }
  }
  try {
    fs.unlinkSync(path.join(tmp, 'node_modules'));
    fs.rmSync(tmp, { recursive: true, force: true });
  } catch (e) { /* es /tmp */ }
  console.log(`\n   ${casos.length - fallos}/${casos.length} comprobaciones\n`);
  process.exit(fallos ? 1 : 0);
})();
