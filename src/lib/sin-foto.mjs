// @ts-check
// Qué mostrar cuando un producto no tiene foto: un ícono del tipo de producto y un nombre corto.
// Se deduce del título (y del id) del producto; si no se reconoce, se usa el ícono de su categoría.

/** @typedef {'cpu' | 'placa' | 'grafica' | 'fuente' | 'ram' | 'monitor' | 'ssd' | 'usb' | 'mouse' | 'teclado'} TipoProducto */

/** El orden importa: lo más específico va primero (una placa "AM5" no es un procesador). */
const REGLAS = /** @type {[TipoProducto, RegExp][]} */ ([
  ['grafica', /tarjeta (de video|gr[aá]fica)|\bgpu\b|radeon|geforce|\brtx\b/],
  ['placa', /placa (madre|base)|tarjeta madre|motherboard/],
  ['fuente', /fuente (de poder|de alimentaci[oó]n)|\bpsu\b/],
  ['usb', /memorias? usb|pendrive|\busb-pny|\bflash drive/],
  ['ram', /memoria ram|\bram\b|\bddr\d/],
  ['ssd', /\bssd\b|\bnvme\b|disco (duro|s[oó]lido|externo)/],
  ['monitor', /\bmonitor/],
  ['teclado', /\bteclado/],
  ['mouse', /\bmouse\b|\brat[oó]n\b/],
  ['cpu', /procesador|\bcpu\b|ryzen|core (ultra|i[3579])/],
]);

/** @type {Record<string, TipoProducto>} */
const POR_CATEGORIA = { componentes: 'cpu', perifericos: 'teclado', monitores: 'monitor', almacenamiento: 'ssd' };

/** @param {{ id: string, titulo: string, categoria: string }} producto @returns {TipoProducto} */
export function tipoDeProducto(producto) {
  const texto = `${producto.titulo} ${producto.id}`.toLowerCase();
  for (const [tipo, patron] of REGLAS) if (patron.test(texto)) return tipo;
  return POR_CATEGORIA[producto.categoria] ?? 'cpu';
}

// Palabras genéricas del inicio del título ("Placa madre", "Mouse gamer inalámbrico"…): no son el nombre.
const DESCRIPTORES = new Set(
  `procesador memoria memorias ram placa madre base tarjeta gráfica grafica de video fuente poder alimentación
  monitor gamer gaming portátil portatil externo interno unidad ssd nvme m.2 sata disco duro sólido mouse ratón teclado mecánico mecanico
  inalámbrico inalambrico usb 2.0 3.0 3.1 3.2 pendrive para con y`.split(/\s+/),
);

const MAX_NOMBRE = 34;

/**
 * Nombre corto para mostrar en grande: marca y modelo, sin la descripción del tipo ni las especificaciones.
 * "Fuente de poder Corsair RM750x de 750 W, 80 Plus Gold…" → "Corsair RM750x".
 * @param {string} titulo
 */
export function nombreCorto(titulo) {
  const palabras = titulo.trim().split(/\s+/);
  let inicio = 0;
  while (inicio < palabras.length - 1 && DESCRIPTORES.has(palabras[inicio].toLowerCase())) inicio++;
  let nombre = palabras
    .slice(inicio)
    .join(' ')
    .split(/,|\s\(|\s[-–—]\s/)[0] // lo que va después de la primera coma o paréntesis son detalles
    .replace(/\s+de\s+\d.*$/i, '') // "… de 27"", "… de 750 W", "… de 128 GB"
    .replace(/\s+\d+(?:[.,]\d+)?\s?(?:GB|TB|MB|W|Hz|")\b.*$/i, '') // "… 32 GB (2x16 GB) DDR5"
    .trim();
  if (!nombre) nombre = titulo.trim();
  if (nombre.length > MAX_NOMBRE) {
    const corte = nombre.slice(0, MAX_NOMBRE + 1).lastIndexOf(' ');
    nombre = `${nombre.slice(0, corte > 10 ? corte : MAX_NOMBRE).trim()}…`;
  }
  return nombre;
}
