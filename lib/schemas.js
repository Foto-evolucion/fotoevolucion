import { z } from "zod";

/**
 * Esquemas de validación compartidos.
 *
 * El mismo archivo corre en el navegador (para dar feedback inmediato) y
 * otra vez en el servidor, dentro del Route Handler. Esto cumple el punto
 * 20 del brief —no confiar únicamente en la validación del frontend— sin
 * escribir las reglas dos veces ni arriesgar que se desincronicen.
 */

const texto = (min, max, campo) =>
  z
    .string()
    .trim()
    .min(min, `Ingresá tu ${campo}.`)
    .max(max, `El ${campo} es demasiado largo.`);

export const esquemaContacto = z.object({
  nombre: texto(2, 60, "nombre"),
  apellido: texto(2, 60, "apellido"),
  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu email.")
    .max(120, "El email es demasiado largo.")
    .email("Revisá el email: parece que falta algo."),
  telefono: z
    .string()
    .trim()
    .min(6, "Ingresá un teléfono de contacto.")
    .max(30, "El teléfono es demasiado largo.")
    .regex(
      /^[\d\s()+-]+$/,
      "El teléfono solo puede tener números, espacios y los signos + ( ) -"
    ),
  mensaje: texto(10, 2000, "mensaje").refine(
    (valor) => valor.length >= 10,
    "Contanos un poco más, así podemos ayudarte mejor."
  ),

  /**
   * Trampa anti-spam. Es un campo oculto para las personas pero visible
   * para los bots, que tienden a completar todo lo que encuentran.
   * Si viene con contenido, la consulta se descarta.
   */
  sitioWeb: z.string().max(0).optional().or(z.literal("")),
});

/** Convierte los errores de Zod en un objeto { campo: mensaje }. */
export function erroresPorCampo(resultado) {
  const errores = {};

  for (const problema of resultado.error.issues) {
    const campo = problema.path[0];
    if (campo && !errores[campo]) errores[campo] = problema.message;
  }

  return errores;
}
