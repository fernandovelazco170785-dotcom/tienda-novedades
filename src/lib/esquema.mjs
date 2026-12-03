// @ts-check
// Reglas que deben cumplir data/products.json y data/categorias.json.
// Se usan en el build (si algo no cumple, el build falla con un mensaje claro)
// y en los scripts de actualización. Archivo .mjs para poder usarlo desde Node sin compilar.

import { z } from 'zod';

export const TAG_AFILIADO = 'tiendanovedad-20';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ASIN = /^[A-Z0-9]{10}$/;
// Detecta precios escritos a mano: "$59", "59 USD", "12 dólares"…
const PRECIO_FIJO = /\$\s?\d|\d\s?(?:usd|us\$|d[oó]lares)\b/i;

/** true si el texto trae un precio escrito ("$59", "59 USD"…). La web nunca los muestra. @param {string} texto */
export const tienePrecioEscrito = (texto) => PRECIO_FIJO.test(texto);
const sinPrecios = (/** @type {string} */ texto) => !tienePrecioEscrito(texto);
const MSG_SIN_PRECIOS = 'no escribas precios fijos; el precio se ve en Amazon';

// La web nunca muestra precios. Los esquemas ya rechazan campos desconocidos;
// esto solo da un mensaje más claro si alguien vuelve a agregar uno de precio.
const CAMPO_DE_PRECIO = /^(precio|price|precio_?original|descuento|discount)/i;

/** @param {unknown} item @returns {string | null} */
function avisoCampoDePrecio(item) {
  if (!item || typeof item !== 'object') return null;
  const campos = Object.keys(item).filter((k) => CAMPO_DE_PRECIO.test(k));
  return campos.length
    ? `el campo ${campos.map((c) => `"${c}"`).join(', ')} no se usa: la web no muestra precios (se ven en Amazon). Bórralo.`
    : null;
}

/**
 * Enlace de afiliado a la búsqueda de Amazon: lo crea el bot para publicar sin esperar a SiteStripe.
 * @param {string} texto lo que se busca (marca y modelo)
 */
export function enlaceBusqueda(texto) {
  const k = texto.trim().replace(/\s+/g, ' ');
  if (!k) throw new Error('el texto de búsqueda está vacío');
  return `https://www.amazon.com/s?${new URLSearchParams({ k, tag: TAG_AFILIADO })}`;
}

/** true si es un enlace a la búsqueda de amazon.com (https://www.amazon.com/s?k=...). @param {string} valor */
export function esEnlaceBusqueda(valor) {
  try {
    const url = new URL(valor);
    return url.hostname === 'www.amazon.com' && url.pathname === '/s';
  } catch {
    return false;
  }
}

/**
 * Devuelve el problema del enlace de afiliado, o null si está bien. Solo se aceptan:
 *   • https://amzn.to/CODIGO — enlace corto de SiteStripe (tu tag va dentro del enlace).
 *   • https://www.amazon.com/s?k=BUSQUEDA&tag=tiendanovedad-20 — búsqueda de Amazon, sin más parámetros.
 *   • https://www.amazon.com/...?tag=tiendanovedad-20 — enlace largo con tu tag a la vista.
 * Cualquier otro dominio (amazon.com sin www, amazon.es, a.co…) hace fallar el build.
 * @param {string} valor
 * @returns {string | null}
 */
export function problemaUrlAfiliado(valor) {
  let url;
  try {
    url = new URL(valor);
  } catch {
    return 'no es una URL válida';
  }
  if (url.protocol !== 'https:') return 'debe empezar con https://';
  if (url.username || url.password || url.port) return 'no puede llevar usuario, contraseña ni puerto';
  if (url.hostname === 'amzn.to') {
    return /^\/[A-Za-z0-9]+\/?$/.test(url.pathname) ? null : 'el enlace corto debe tener la forma https://amzn.to/CODIGO';
  }
  if (url.hostname !== 'www.amazon.com') {
    return `el dominio "${url.hostname}" no está permitido: usa https://amzn.to/... o https://www.amazon.com/...`;
  }
  if (url.searchParams.get('tag') !== TAG_AFILIADO) return `debe llevar tag=${TAG_AFILIADO}`;
  if (url.pathname === '/s' || url.pathname.startsWith('/s/')) {
    // Búsqueda: exactamente /s con un solo k (no vacío) y un solo tag; nada más.
    const claves = [...url.searchParams.keys()].sort();
    if (url.pathname !== '/s' || claves.join(',') !== 'k,tag' || !url.searchParams.get('k')?.trim() || url.hash) {
      return `la búsqueda debe tener la forma https://www.amazon.com/s?k=BUSQUEDA&tag=${TAG_AFILIADO}, sin otros parámetros`;
    }
  }
  return null;
}

/** true si es un enlace corto de SiteStripe (https://amzn.to/...). @param {string} valor */
export function esEnlaceCorto(valor) {
  try {
    return new URL(valor).hostname === 'amzn.to';
  } catch {
    return false;
  }
}

/**
 * Extrae el ASIN de un enlace largo de Amazon (/dp/ASIN o /gp/product/ASIN).
 * Los enlaces amzn.to no lo muestran: devuelve null.
 * @param {string} valor
 * @returns {string | null}
 */
export function asinDeUrl(valor) {
  const m = valor.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#]|$)/);
  return m ? m[1] : null;
}

export const categoriaSchema = z.strictObject({
  slug: z.string().regex(SLUG, 'usa solo minúsculas, números y guiones (ej: "perifericos")'),
  nombre: z.string().trim().min(2),
  descripcion: z.string().trim().min(10).max(200),
});

// Campos compartidos por productos publicados y pendientes.
const urlAfiliado = z.string().superRefine((valor, ctx) => {
  const problema = problemaUrlAfiliado(valor);
  if (problema) ctx.addIssue({ code: 'custom', message: problema });
});

const campos = {
  id: z.string().regex(SLUG, 'usa solo minúsculas, números y guiones (ej: "mouse-razer-viper")'),
  asin: z.union([z.literal(''), z.string().regex(ASIN, 'el ASIN tiene 10 letras/números en mayúscula')]),
  titulo: z.string().trim().min(5).max(140).refine(sinPrecios, MSG_SIN_PRECIOS),
  categoria: z.string().regex(SLUG, 'usa el "slug" de data/categorias.json'),
  descripcion_corta: z.string().trim().min(20).max(320).refine(sinPrecios, MSG_SIN_PRECIOS),
  imagen: z.union([z.literal(''), z.url({ protocol: /^https$/, error: 'debe ser una URL https o quedar vacía' })]),
  destacado: z.boolean(),
  fecha: z.iso.date({ error: 'usa el formato AAAA-MM-DD' }),
};

/**
 * El ASIN depende del tipo de enlace:
 *   • amzn.to: opcional (el enlace corto no lo muestra).
 *   • búsqueda (www.amazon.com/s?k=…): vacío, porque no apunta a un producto concreto.
 *   • www.amazon.com: se toma del enlace (/dp/ASIN). Si escribes uno, debe coincidir;
 *     si el enlace no lo trae, hay que escribirlo.
 */
const reglasAsin = (
  /** @type {{ asin?: string, url_afiliado: string }} */ p,
  /** @type {z.RefinementCtx} */ ctx,
) => {
  // Sin enlace (pendiente) o con un enlace inválido (ese error ya se informa) no hay nada que revisar.
  if (!p.url_afiliado || problemaUrlAfiliado(p.url_afiliado) || esEnlaceCorto(p.url_afiliado)) return;
  if (esEnlaceBusqueda(p.url_afiliado)) {
    // Una búsqueda no apunta a un producto concreto: un ASIN escrito a mano no se podría comprobar.
    if (p.asin) ctx.addIssue({ code: 'custom', path: ['asin'], message: 'con un enlace de búsqueda (/s?k=…) el asin va vacío' });
    return;
  }
  const asinEnlace = asinDeUrl(p.url_afiliado);
  if (!asinEnlace && !p.asin) {
    ctx.addIssue({
      code: 'custom',
      path: ['asin'],
      message: 'el enlace de amazon.com no muestra el ASIN (/dp/...): usa el enlace del producto o escribe el asin',
    });
  } else if (asinEnlace && p.asin && asinEnlace !== p.asin) {
    ctx.addIssue({ code: 'custom', path: ['asin'], message: `no coincide con el ASIN del enlace (${asinEnlace})` });
  }
};

export const productoSchema = z
  .strictObject({
    id: campos.id,
    asin: campos.asin.optional(),
    titulo: campos.titulo,
    categoria: campos.categoria,
    descripcion_corta: campos.descripcion_corta,
    imagen: campos.imagen,
    url_afiliado: urlAfiliado,
    destacado: campos.destacado,
    fecha_agregado: campos.fecha,
  })
  .superRefine(reglasAsin)
  // Resultado normalizado: asin siempre presente ("" con amzn.to) y tomado del enlace largo si falta.
  .transform((p) => ({
    id: p.id,
    asin: p.asin || asinDeUrl(p.url_afiliado) || '',
    titulo: p.titulo,
    categoria: p.categoria,
    descripcion_corta: p.descripcion_corta,
    imagen: p.imagen,
    url_afiliado: p.url_afiliado,
    destacado: p.destacado,
    fecha_agregado: p.fecha_agregado,
  }));

// Producto propuesto que espera revisión en data/pendientes.json.
// Se publica cuando tiene url_afiliado; con estado "descartado" pasa al historial.
export const pendienteSchema = z
  .strictObject({
    id: campos.id,
    estado: z.enum(['pendiente', 'descartado'], { error: 'usa "pendiente" o "descartado"' }),
    url_afiliado: z.union([z.literal(''), urlAfiliado]),
    imagen: campos.imagen,
    titulo: campos.titulo,
    categoria: campos.categoria,
    descripcion_corta: campos.descripcion_corta,
    destacado: campos.destacado,
    asin: campos.asin,
    buscar_en_amazon: z.string().trim().min(3).max(120),
    motivo: z.string().trim().min(5).max(400),
    fuentes: z.array(z.url({ protocol: /^https?$/ })).max(5),
    fecha_propuesta: campos.fecha,
  })
  .superRefine(reglasAsin);

// Historial de lo que salió del catálogo, para no volver a proponerlo y poder restaurarlo.
export const descartadoSchema = z.strictObject({
  tipo: z.enum(['retirado', 'descartado']),
  fecha: campos.fecha,
  motivo: z.string().trim().min(3).max(400),
  fuentes: z.array(z.string()).max(5),
  // Copia completa del producto o pendiente original.
  item: z.looseObject({ id: z.string(), titulo: z.string(), categoria: z.string() }),
});

/** @typedef {z.infer<typeof productoSchema>} Producto */
/** @typedef {z.infer<typeof categoriaSchema>} Categoria */
/** @typedef {z.infer<typeof pendienteSchema>} Pendiente */
/** @typedef {z.infer<typeof descartadoSchema>} Descartado */

const sangrar = (/** @type {string} */ texto) => texto.replace(/^/gm, '    ');

/**
 * Valida el catálogo completo. Si hay errores lanza uno solo que los lista todos.
 * @param {unknown} productosCrudos contenido de data/products.json
 * @param {unknown} categoriasCrudas contenido de data/categorias.json
 * @returns {{ productos: Producto[], categorias: Categoria[] }}
 */
export function validarCatalogo(productosCrudos, categoriasCrudas) {
  const cats = z.array(categoriaSchema).min(1).safeParse(categoriasCrudas);
  if (!cats.success) {
    throw new Error(`data/categorias.json tiene errores:\n${sangrar(z.prettifyError(cats.error))}`);
  }
  const slugs = cats.data.map((c) => c.slug);
  if (new Set(slugs).size !== slugs.length) {
    throw new Error('data/categorias.json tiene slugs repetidos');
  }

  if (!Array.isArray(productosCrudos)) {
    throw new Error('data/products.json debe ser una lista: [ {...}, {...} ]');
  }

  /** @type {string[]} */
  const errores = [];
  /** @type {Producto[]} */
  const productos = [];
  const ids = new Set();
  const asins = new Set();

  productosCrudos.forEach((crudo, i) => {
    const id = crudo && typeof crudo.id === 'string' ? ` (id: ${crudo.id})` : '';
    const etiqueta = `Producto #${i + 1}${id}`;
    const precio = avisoCampoDePrecio(crudo);
    if (precio) {
      errores.push(`${etiqueta}: ${precio}`);
      return;
    }
    const r = productoSchema.safeParse(crudo);
    if (!r.success) {
      errores.push(`${etiqueta}:\n${sangrar(z.prettifyError(r.error))}`);
      return;
    }
    const p = r.data;
    if (!slugs.includes(p.categoria)) {
      errores.push(`${etiqueta}: la categoría "${p.categoria}" no existe (usa: ${slugs.join(', ')})`);
    }
    if (ids.has(p.id)) errores.push(`${etiqueta}: el id está repetido`);
    if (p.asin && asins.has(p.asin)) errores.push(`${etiqueta}: el ASIN ${p.asin} está repetido`);
    ids.add(p.id);
    if (p.asin) asins.add(p.asin);
    productos.push(p);
  });

  if (errores.length > 0) {
    throw new Error(`data/products.json tiene ${errores.length} error(es):\n\n${errores.join('\n\n')}`);
  }
  return { productos, categorias: cats.data };
}

/**
 * Valida una lista de data/ (pendientes o descartados). Si hay errores lanza uno solo que los lista todos.
 * @template T
 * @param {z.ZodType<T>} schema
 * @param {unknown} crudo
 * @param {string} archivo nombre del archivo, para el mensaje de error
 * @returns {T[]}
 */
export function validarLista(schema, crudo, archivo) {
  if (!Array.isArray(crudo)) throw new Error(`${archivo} debe ser una lista: [ {...}, {...} ]`);
  /** @type {string[]} */
  const errores = [];
  /** @type {T[]} */
  const items = [];
  crudo.forEach((item, i) => {
    const id = item && typeof item.id === 'string' ? ` (id: ${item.id})` : '';
    const precio = avisoCampoDePrecio(item);
    if (precio) {
      errores.push(`Elemento #${i + 1}${id}: ${precio}`);
      return;
    }
    const r = schema.safeParse(item);
    if (r.success) {
      items.push(r.data);
    } else {
      errores.push(`Elemento #${i + 1}${id}:\n${sangrar(z.prettifyError(r.error))}`);
    }
  });
  if (errores.length > 0) {
    throw new Error(`${archivo} tiene ${errores.length} error(es):\n\n${errores.join('\n\n')}`);
  }
  return items;
}
