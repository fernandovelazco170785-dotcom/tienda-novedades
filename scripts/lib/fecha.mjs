// @ts-check
// Fecha "de hoy" de la tienda: la de Lima (UTC-5), no la de UTC.
// GitHub suele lanzar los horarios con horas de atraso; una ejecución del lunes que arranca a las
// 19:00 de Lima ya es martes en UTC. Con la fecha de Lima, la rotación de guías no se salta un día
// y fecha_agregado coincide con el día en que el dueño ve el cambio.

export const ZONA_TIENDA = 'America/Lima';

/**
 * AAAA-MM-DD en la zona de la tienda. FECHA_HOY (solo para pruebas) fija la fecha.
 * @param {Date} [ahora] @param {NodeJS.ProcessEnv} [env]
 */
export function fechaDeHoy(ahora = new Date(), env = process.env) {
  const fija = env.FECHA_HOY;
  if (fija) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fija)) throw new Error('FECHA_HOY debe tener el formato AAAA-MM-DD');
    return fija;
  }
  // en-CA da el formato AAAA-MM-DD.
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_TIENDA, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora);
}
