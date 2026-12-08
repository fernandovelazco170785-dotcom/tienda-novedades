// Diseño para productos sin foto: ícono según el tipo de producto y nombre corto.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nombreCorto, tipoDeProducto } from '../../src/lib/sin-foto.mjs';

const producto = (titulo, categoria = 'componentes', id = 'x') => ({ id, titulo, categoria });

test('reconoce el tipo de producto por el título', () => {
  const casos = [
    ['Procesador AMD Ryzen 7 9850X3D, 8 núcleos y 16 hilos, 3D V-Cache, AM5', 'cpu'],
    ['Procesador Intel Core Ultra 5 225F, 10 núcleos (6P + 4E)', 'cpu'],
    ['Placa madre MSI MAG B850 Tomahawk MAX WiFi, AM5, ATX, Wi-Fi 7 y PCIe 5.0', 'placa'],
    ['Tarjeta gráfica XFX Swift AMD Radeon RX 9070, 16 GB GDDR6, PCIe 5.0', 'grafica'],
    ['Fuente de poder Corsair RM750x de 750 W, 80 Plus Gold, totalmente modular, ATX 3.1', 'fuente'],
    ['Memoria RAM Patriot Viper Venom 32 GB (2x16 GB) DDR5 6000 MHz CL30', 'ram'],
    ['Monitor gamer AOC Q27G3XMN de 27" QHD, 180 Hz', 'monitor'],
    ['SSD portátil Samsung T9, USB 3.2 Gen 2x2, 2.000 MB/s', 'ssd'],
    ['Memorias USB 3.0 PNY Turbo Attaché 3 de 128 GB, paquete de 5', 'usb'],
    ['Mouse gamer inalámbrico Razer Viper V3 Pro, 54 g, 8000 Hz', 'mouse'],
    ['Teclado mecánico inalámbrico AULA F75 Pro, 75%, RGB, hot-swap', 'teclado'],
  ];
  for (const [titulo, tipo] of casos) assert.equal(tipoDeProducto(producto(titulo)), tipo, titulo);
});

test('si el título no dice qué es, usa el ícono de la categoría', () => {
  assert.equal(tipoDeProducto(producto('Kit Ejemplo X1', 'perifericos')), 'teclado');
  assert.equal(tipoDeProducto(producto('Kit Ejemplo X1', 'almacenamiento')), 'ssd');
  assert.equal(tipoDeProducto(producto('Kit Ejemplo X1', 'monitores')), 'monitor');
  assert.equal(tipoDeProducto(producto('Kit Ejemplo X1', 'componentes')), 'cpu');
});

// Ojo: no exigir nada del catálogo real que dependa de cómo Claude redacte los títulos. El bot agrega
// productos y luego corre npm test; una prueba así haría fallar la actualización semanal.
test('cualquier producto del catálogo real tiene un ícono válido', () => {
  const tipos = ['cpu', 'placa', 'grafica', 'fuente', 'ram', 'monitor', 'ssd', 'usb', 'mouse', 'teclado'];
  for (const p of JSON.parse(readFileSync('data/products.json', 'utf8'))) assert.ok(tipos.includes(tipoDeProducto(p)), p.id);
  assert.equal(tipoDeProducto(producto('Webcam Logitech C920 Full HD', 'perifericos')), 'teclado');
});

test('el nombre corto deja marca y modelo, sin especificaciones', () => {
  assert.equal(nombreCorto('Fuente de poder Corsair RM750x de 750 W, 80 Plus Gold, totalmente modular, ATX 3.1'), 'Corsair RM750x');
  assert.equal(nombreCorto('Monitor gamer AOC Q27G3XMN de 27" QHD, 180 Hz, Mini LED con HDR'), 'AOC Q27G3XMN');
  assert.equal(nombreCorto('Memoria RAM Patriot Viper Venom 32 GB (2x16 GB) DDR5 6000 MHz CL30, XMP 3.0 y EXPO'), 'Patriot Viper Venom');
  assert.equal(nombreCorto('Procesador AMD Ryzen 7 9850X3D, 8 núcleos y 16 hilos, 3D V-Cache, AM5'), 'AMD Ryzen 7 9850X3D');
  assert.equal(nombreCorto('Memorias USB 3.0 PNY Turbo Attaché 3 de 128 GB, paquete de 5'), 'PNY Turbo Attaché 3');
  assert.equal(nombreCorto('Teclado mecánico inalámbrico AULA F75 Pro, 75%, RGB, hot-swap'), 'AULA F75 Pro');
  assert.equal(nombreCorto('Tarjeta gráfica XFX Swift AMD Radeon RX 9070, 16 GB GDDR6'), 'XFX Swift AMD Radeon RX 9070');
  assert.equal(nombreCorto('SSD NVMe Samsung 990 PRO de 2 TB, M.2 PCIe 4.0, hasta 7.450 MB/s'), 'Samsung 990 PRO');
});

test('el nombre corto nunca queda vacío ni demasiado largo', () => {
  assert.equal(nombreCorto('Monitor'), 'Monitor');
  const largo = nombreCorto('Producto Ejemplo Con Un Nombre Muy Pero Muy Largo Que No Cabe En La Tarjeta');
  assert.ok(largo.length <= 35, largo);
  assert.ok(largo.endsWith('…'));
  for (const p of JSON.parse(readFileSync('data/products.json', 'utf8'))) {
    const n = nombreCorto(p.titulo);
    assert.ok(n.length >= 3 && n.length <= 35, `${p.id}: "${n}"`);
  }
});
