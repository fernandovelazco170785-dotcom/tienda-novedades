// Pruebas de las reglas del catálogo. Ejecuta: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
  enlaceBusqueda,
  esEnlaceBusqueda,
  pendienteSchema,
  problemaUrlAfiliado,
  productoSchema,
  validarCatalogo,
} from '../../src/lib/esquema.mjs';
import { agregarPropuestas, publicarListos } from '../lib/datos.mjs';

const TAG = 'tag=tiendanovedad-20';

const producto = (cambios = {}) => ({
  id: 'mouse-prueba',
  asin: '',
  titulo: 'Mouse de prueba inalámbrico',
  categoria: 'perifericos',
  descripcion_corta: 'Descripción de prueba con el largo mínimo que pide el esquema.',
  imagen: '',
  url_afiliado: 'https://amzn.to/4y3te4F',
  destacado: false,
  fecha_agregado: '2026-10-03',
  ...cambios,
});

test('acepta solo amzn.to y www.amazon.com con el tag', () => {
  const validos = [
    'https://amzn.to/4y3te4F',
    `https://www.amazon.com/dp/B0D6NN6TM7?${TAG}`,
    `https://www.amazon.com/Razer-Viper/dp/B0D6NN6TM7/ref=sr_1_1?${TAG}&linkCode=ll1`,
  ];
  for (const url of validos) assert.equal(problemaUrlAfiliado(url), null, url);

  const invalidos = [
    'http://amzn.to/4y3te4F', // sin https
    'https://amzn.to/', // sin código
    `https://amazon.com/dp/B0D6NN6TM7?${TAG}`, // sin www
    `https://www.amazon.es/dp/B0D6NN6TM7?${TAG}`, // otro país
    `https://smile.amazon.com/dp/B0D6NN6TM7?${TAG}`,
    'https://a.co/d/abc123',
    `https://www.amazon.com.otro-sitio.com/dp/B0D6NN6TM7?${TAG}`,
    `https://www.amazon.com@otro-sitio.com/dp/B0D6NN6TM7?${TAG}`,
    `https://www.amazon.com:8443/dp/B0D6NN6TM7?${TAG}`,
    'https://www.amazon.com/dp/B0D6NN6TM7', // sin tag
    'https://www.amazon.com/dp/B0D6NN6TM7?tag=otra-20', // tag ajeno
    'https://ejemplo.com/producto',
  ];
  for (const url of invalidos) assert.notEqual(problemaUrlAfiliado(url), null, url);
});

test('asin opcional con amzn.to', () => {
  const sinCampo = producto();
  delete sinCampo.asin;
  assert.equal(productoSchema.parse(sinCampo).asin, '');
  assert.equal(productoSchema.parse(producto({ asin: '' })).asin, '');
  assert.equal(productoSchema.parse(producto({ asin: 'B0D6NN6TM7' })).asin, 'B0D6NN6TM7');
});

test('con www.amazon.com el asin se toma del enlace', () => {
  const url = `https://www.amazon.com/dp/B0D6NN6TM7?${TAG}`;
  assert.equal(productoSchema.parse(producto({ url_afiliado: url, asin: '' })).asin, 'B0D6NN6TM7');
  assert.equal(productoSchema.safeParse(producto({ url_afiliado: url, asin: 'B000000001' })).success, false);
  // Enlace de amazon.com sin /dp/ y sin asin: no hay de dónde sacarlo.
  const sinDp = `https://www.amazon.com/stores/Razer/page/123?${TAG}`;
  assert.equal(productoSchema.safeParse(producto({ url_afiliado: sinDp, asin: '' })).success, false);
});

test('un dominio no permitido hace fallar el catálogo', () => {
  const productos = JSON.parse(readFileSync('data/products.json', 'utf8'));
  const categorias = JSON.parse(readFileSync('data/categorias.json', 'utf8'));
  assert.equal(validarCatalogo(productos, categorias).productos.length, productos.length);
  productos[0].url_afiliado = `https://www.amazon.es/dp/B0D6NN6TM7?${TAG}`;
  assert.throws(() => validarCatalogo(productos, categorias), /no está permitido/);
});

test('las propuestas de Claude entran sin asin ni enlace', () => {
  const datos = { productos: [], categorias: [], pendientes: [], descartados: [] };
  const base = {
    titulo: 'SSD Samsung 990 EVO Plus 2 TB, NVMe PCIe 4.0',
    descripcion_corta: 'Unidad rápida para juegos y archivos grandes; revisa que tu placa tenga una ranura M.2 libre.',
    motivo: 'Novedad del mes.',
    buscar_en_amazon: 'Samsung 990 EVO Plus 2TB',
    fuentes: [],
  };
  const { agregadas, rechazadas } = agregarPropuestas(
    datos,
    'almacenamiento',
    [
      // Campos de más (asin, enlace, precio) se ignoran.
      { ...base, id: 'ssd-samsung-990-evo-plus-2tb', asin: 'B0DHLCRF91', url_afiliado: 'https://amzn.to/x', precio: 9 },
      { ...base, id: 'ssd-con-asin', titulo: 'SSD Crucial T500 1 TB', buscar_en_amazon: 'Crucial T500 B0CK2V1XTV' },
      { ...base, id: 'ssd-con-link', titulo: 'SSD WD Black SN850X 1 TB', motivo: 'Visto en https://www.amazon.com/dp/B0B7CKVCCV' },
      { ...base, id: 'ssd-con-corto', titulo: 'SSD Kingston KC3000 1 TB', motivo: 'Link: amzn.to/abc' },
    ],
    5,
    '2026-10-03',
  );
  assert.deepEqual(
    agregadas.map((p) => [p.id, p.asin, p.url_afiliado, 'precio' in p]),
    [['ssd-samsung-990-evo-plus-2tb', '', '', false]],
  );
  assert.equal(rechazadas.length, 3);
  assert.ok(rechazadas.every((r) => r.includes('enlace o ASIN')));
});

test('se publica todo: con el enlace del dueño si lo pegó, o con uno de búsqueda', () => {
  const pendiente = (id, url, cambios = {}) => ({
    id,
    estado: 'pendiente',
    url_afiliado: url,
    imagen: '',
    titulo: `Producto de prueba ${id}`,
    categoria: 'perifericos',
    descripcion_corta: 'Descripción de prueba con el largo mínimo que pide el esquema.',
    destacado: false,
    asin: '',
    buscar_en_amazon: 'Logitech  G Pro X Superlight 2',
    motivo: 'prueba',
    fuentes: [],
    fecha_propuesta: '2026-10-01',
    ...cambios,
  });
  const datos = {
    productos: [],
    categorias: [],
    pendientes: [
      pendiente('sin-enlace', ''),
      pendiente('con-corto', 'https://amzn.to/4y3te4F'),
      pendiente('con-largo', `https://www.amazon.com/dp/B0D6NN6TM7?${TAG}`),
      pendiente('descartado', '', { estado: 'descartado' }),
    ],
    descartados: [],
  };
  const { publicados, descartadosAhora, errores } = publicarListos(datos, '2026-10-03');
  assert.deepEqual(errores, []);
  assert.deepEqual(
    publicados.map((p) => [p.id, p.asin, p.url_afiliado]),
    [
      ['sin-enlace', '', `https://www.amazon.com/s?k=Logitech+G+Pro+X+Superlight+2&${TAG}`],
      ['con-corto', '', 'https://amzn.to/4y3te4F'],
      ['con-largo', 'B0D6NN6TM7', `https://www.amazon.com/dp/B0D6NN6TM7?${TAG}`],
    ],
  );
  assert.deepEqual(descartadosAhora.map((p) => p.id), ['descartado']);
  assert.deepEqual(datos.pendientes, []);
});

test('el enlace de búsqueda solo se acepta como www.amazon.com/s con k y tag', () => {
  const url = enlaceBusqueda('Corsair RM750x ATX 3.1 750W');
  assert.equal(url, `https://www.amazon.com/s?k=Corsair+RM750x+ATX+3.1+750W&${TAG}`);
  assert.equal(problemaUrlAfiliado(url), null);
  assert.ok(esEnlaceBusqueda(url));
  assert.equal(problemaUrlAfiliado(enlaceBusqueda('Ryzen 7 & más #1 ?x=1')), null); // se codifica
  assert.throws(() => enlaceBusqueda('   '), /vacío/);
  const invalidos = [
    `https://www.amazon.com/s?k=ssd&${TAG}&ref=nb_sb_noss`, // parámetros de más
    `https://www.amazon.com/s?k=ssd&${TAG}&tag=otra-20`, // dos tag
    `https://www.amazon.com/s?k=ssd&k=hdd&${TAG}`, // dos k
    `https://www.amazon.com/s?k=&${TAG}`, // búsqueda vacía
    `https://www.amazon.com/s?k=+&${TAG}`,
    `https://www.amazon.com/s?${TAG}`, // sin k
    'https://www.amazon.com/s?k=ssd', // sin tag
    'https://www.amazon.com/s?k=ssd&tag=otra-20',
    `https://www.amazon.com/s/?k=ssd&${TAG}`, // otra ruta
    `https://www.amazon.com/s/ref=nb?k=ssd&${TAG}`,
    `https://www.amazon.com/s?k=ssd&${TAG}#x`,
    `https://amazon.com/s?k=ssd&${TAG}`, // sin www
    `https://www.amazon.es/s?k=ssd&${TAG}`,
    `http://www.amazon.com/s?k=ssd&${TAG}`,
  ];
  for (const u of invalidos) assert.notEqual(problemaUrlAfiliado(u), null, u);
  // Los enlaces normales de producto siguen igual, también con un slug que empieza con "s".
  assert.equal(problemaUrlAfiliado(`https://www.amazon.com/samsung-ssd/dp/B0DHLCRF91?${TAG}`), null);
});

test('con enlace de búsqueda el asin va vacío, y el de SiteStripe lo reemplaza sin problema', () => {
  const busqueda = enlaceBusqueda('Razer Viper V3 Pro');
  assert.equal(productoSchema.parse(producto({ url_afiliado: busqueda, asin: '' })).asin, '');
  assert.equal(productoSchema.safeParse(producto({ url_afiliado: busqueda, asin: 'B0D6NN6TM7' })).success, false);
  // El dueño pega su enlace corto encima del de búsqueda: sigue siendo válido.
  assert.equal(productoSchema.parse(producto({ url_afiliado: 'https://amzn.to/45KAQNb' })).url_afiliado, 'https://amzn.to/45KAQNb');
  // Un pendiente también acepta el enlace de búsqueda.
  const pend = {
    id: 'p',
    estado: 'pendiente',
    url_afiliado: busqueda,
    imagen: '',
    titulo: 'Mouse de prueba inalámbrico',
    categoria: 'perifericos',
    descripcion_corta: 'Descripción de prueba con el largo mínimo que pide el esquema.',
    destacado: false,
    asin: '',
    buscar_en_amazon: 'Razer Viper V3 Pro',
    motivo: 'prueba',
    fuentes: [],
    fecha_propuesta: '2026-10-01',
  };
  assert.equal(pendienteSchema.safeParse(pend).success, true);
});

test('npm run publicar publica los pendientes reales de data/ con enlaces válidos', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'publicar-'));
  cpSync('data', join(dir, 'data'), { recursive: true });
  const antes = JSON.parse(readFileSync(join(dir, 'data', 'pendientes.json'), 'utf8'));
  const productosAntes = JSON.parse(readFileSync(join(dir, 'data', 'products.json'), 'utf8'));
  await promisify(execFile)(process.execPath, ['scripts/actualizar.mjs', '--modo', 'solo_publicar'], {
    env: { ...process.env, CATALOGO_DIR: join(dir, 'data'), RESUMEN_DIR: join(dir, 'tmp'), FECHA_HOY: '2026-12-03' },
  });
  const productos = JSON.parse(readFileSync(join(dir, 'data', 'products.json'), 'utf8'));
  const categorias = JSON.parse(readFileSync(join(dir, 'data', 'categorias.json'), 'utf8'));
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'data', 'pendientes.json'), 'utf8')), []);
  const pendientesActivos = antes.filter((p) => p.estado === 'pendiente');
  assert.equal(productos.length, productosAntes.length + pendientesActivos.length);
  for (const p of pendientesActivos) {
    const publicado = productos.find((x) => x.id === p.id);
    assert.ok(publicado, p.id);
    assert.equal(publicado.url_afiliado, p.url_afiliado || enlaceBusqueda(p.buscar_en_amazon));
  }
  // El catálogo resultante pasa las mismas reglas que el build.
  assert.equal(validarCatalogo(productos, categorias).productos.length, productos.length);
});
