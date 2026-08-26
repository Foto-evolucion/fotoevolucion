/**
 * Límite de envíos por IP, en memoria.
 *
 * Alcanza para el volumen de una escuela y no agrega infraestructura.
 * Tiene una limitación conocida: en Vercel cada instancia serverless
 * tiene su propia memoria, así que el límite es por instancia y se
 * reinicia en los despliegues. Es una barrera contra el spam automático,
 * no un control de seguridad estricto.
 *
 * Si en algún momento hace falta algo firme, se reemplaza por Upstash
 * sin tocar quien lo llama.
 */

const intentos = new Map();

const VENTANA_MS = 10 * 60 * 1000; // 10 minutos
const MAXIMO = 5;

/** Evita que el Map crezca sin control. */
function limpiar(ahora) {
  for (const [clave, marcas] of intentos) {
    const vigentes = marcas.filter((marca) => ahora - marca < VENTANA_MS);
    if (vigentes.length === 0) intentos.delete(clave);
    else intentos.set(clave, vigentes);
  }
}

export function permitido(identificador) {
  const ahora = Date.now();

  if (intentos.size > 500) limpiar(ahora);

  const marcas = (intentos.get(identificador) ?? []).filter(
    (marca) => ahora - marca < VENTANA_MS
  );

  if (marcas.length >= MAXIMO) {
    return { ok: false, esperaMinutos: Math.ceil(VENTANA_MS / 60000) };
  }

  marcas.push(ahora);
  intentos.set(identificador, marcas);

  return { ok: true };
}

/** Extrae la IP del cliente detrás del proxy de Vercel. */
export function ipDeLaPeticion(request) {
  const reenviada = request.headers.get("x-forwarded-for");
  if (reenviada) return reenviada.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "desconocida";
}
