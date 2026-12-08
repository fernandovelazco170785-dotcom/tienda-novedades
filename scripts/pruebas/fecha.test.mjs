// La fecha de la tienda es la de Lima: GitHub lanza los horarios con horas de atraso.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fechaDeHoy } from '../lib/fecha.mjs';
import { categoriaDelDia } from '../lib/generar-guias.mjs';

const sinFija = {};
const categorias = ['componentes', 'perifericos', 'monitores', 'almacenamiento'].map((slug) => ({ slug }));

test('la fecha de hoy es la de Lima, no la de UTC', () => {
  assert.equal(fechaDeHoy(new Date('2026-12-08T00:14:46Z'), sinFija), '2026-12-07'); // 19:14 del lunes en Lima
  assert.equal(fechaDeHoy(new Date('2026-12-08T04:59:59Z'), sinFija), '2026-12-07');
  assert.equal(fechaDeHoy(new Date('2026-12-08T05:00:00Z'), sinFija), '2026-12-08'); // medianoche en Lima
  assert.equal(fechaDeHoy(new Date('2026-12-31T23:30:00Z'), sinFija), '2026-12-31');
  assert.equal(fechaDeHoy(new Date(), { FECHA_HOY: '2026-11-27' }), '2026-11-27');
  assert.throws(() => fechaDeHoy(new Date(), { FECHA_HOY: '27/11/2026' }), /AAAA-MM-DD/);
});

test('con las horas reales de inicio de diciembre, la rotación de guías no se salta ninguna categoría', () => {
  // Inicio real de las ejecuciones programadas (cron de las 11:00 UTC, lanzadas con atraso por GitHub).
  const inicios = ['2026-12-04T19:32:37Z', '2026-12-05T19:01:27Z', '2026-12-06T18:59:32Z', '2026-12-08T00:14:46Z'];
  const elegidas = inicios.map((i) => categoriaDelDia(categorias, fechaDeHoy(new Date(i), sinFija)).slug);
  assert.deepEqual(elegidas, ['almacenamiento', 'componentes', 'perifericos', 'monitores']);
  // Con la fecha UTC, el lunes 7 caía en el día 8 y tocaba almacenamiento otra vez (se saltaba monitores).
  assert.equal(categoriaDelDia(categorias, '2026-12-08').slug, 'almacenamiento');
});

test('los workflows ponen la fecha de Lima en los títulos de los PR', () => {
  for (const archivo of ['actualizar-catalogo.yml', 'generar-guias.yml']) {
    const texto = readFileSync(`.github/workflows/${archivo}`, 'utf8');
    assert.doesNotMatch(texto, /date -u/, archivo);
    assert.match(texto, /TZ=America\/Lima date \+%F/, archivo);
  }
});
