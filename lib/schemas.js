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
  /* Opcional, como lo pide el diseño: para responder una consulta
     alcanza con el nombre, y un campo menos obligatorio es un motivo
     menos para abandonar el formulario. En la inscripción sí hace
     falta, porque ahí se arma la matrícula. */
  apellido: z.union([z.literal(""), texto(2, 60, "apellido")]),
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

/**
 * Formulario de inscripción.
 *
 * Se completa después de aceptar los Términos y Condiciones, desde el
 * enlace privado que envía la escuela.
 */
const HOY = () => new Date();

export const esquemaInscripcion = z.object({
  nombre: texto(2, 60, "nombre"),
  apellido: texto(2, 60, "apellido"),

  dni: z
    .string()
    .trim()
    .min(1, "Ingresá tu DNI.")
    .regex(/^[\d.]+$/, "El DNI solo puede tener números y puntos.")
    .transform((valor) => valor.replaceAll(".", ""))
    .refine(
      (valor) => valor.length >= 7 && valor.length <= 8,
      "El DNI tiene que tener 7 u 8 números."
    ),

  fechaNacimiento: z
    .string()
    .trim()
    .min(1, "Ingresá tu fecha de nacimiento.")
    .refine((valor) => !Number.isNaN(Date.parse(valor)), "Revisá la fecha.")
    .refine((valor) => new Date(valor) < HOY(), "La fecha no puede ser futura.")
    .refine((valor) => {
      const anios =
        (HOY() - new Date(valor)) / (365.25 * 24 * 60 * 60 * 1000);
      return anios >= 14 && anios <= 100;
    }, "Revisá la fecha de nacimiento."),

  celular: z
    .string()
    .trim()
    .min(6, "Ingresá tu celular.")
    .max(30, "El celular es demasiado largo.")
    .regex(
      /^[\d\s()+-]+$/,
      "El celular solo puede tener números, espacios y los signos + ( ) -"
    ),

  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu email.")
    .max(120, "El email es demasiado largo.")
    .email("Revisá el email: parece que falta algo."),

  curso: z.string().trim().min(1, "Falta el curso."),

  cursada: z
    .string()
    .trim()
    .min(1, "Elegí un día y horario de cursada."),

  /* La aceptación es obligatoria: sin esto no hay inscripción. */
  aceptaTerminos: z
    .literal(true, {
      errorMap: () => ({
        message: "Para continuar tenés que aceptar los Términos y Condiciones.",
      }),
    }),

  /** Trampa anti-spam, igual que en el formulario de contacto. */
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
