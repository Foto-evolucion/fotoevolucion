import fs from "node:fs";
import path from "node:path";

/**
 * Lee los Términos y Condiciones desde los .txt que pasó la escuela.
 *
 * Se leen en el build, no en cada visita: las páginas salen estáticas.
 * Mantenerlos como texto plano hace que la escuela pueda actualizarlos
 * sin tocar código ni escapar caracteres.
 *
 * PENDIENTE_CLIENTE — antes de publicar hay que resolver dos cosas en los
 * documentos originales:
 *   1. Puntos duplicados. En "Curso inicial" y "Curso inicial avanzado"
 *      los puntos 6 y 7 son idénticos; en "Curso profesional", el 16 y el
 *      17. Se muestran tal como están: no corregimos un texto legal por
 *      cuenta ajena.
 *   2. El encabezado dice "completá solo cuando vayas a ¡Realizar el
 *      pago!", pero la web no procesa pagos. Acá la aceptación es el paso
 *      previo al pago presencial.
 */

const CARPETA = path.join(process.cwd(), "content", "terminos");

export const documentos = [
  {
    slug: "curso-inicial",
    titulo: "Curso Inicial",
    archivo: "curso-inicial.txt",
  },
  {
    slug: "curso-inicial-avanzado",
    titulo: "Curso Inicial Avanzado",
    archivo: "curso-inicial-avanzado.txt",
  },
  {
    slug: "curso-profesional",
    titulo: "Curso Profesional",
    archivo: "curso-profesional.txt",
  },
];

/**
 * Convierte el texto plano en estructura.
 *
 * **Nada del archivo se descarta.** Es la regla, y viene de un problema
 * concreto: la versión anterior salteaba en silencio toda línea que no
 * empezara con `N)`, más cuatro frases del formulario en papel que
 * reconocía por su texto. El efecto era que la escuela editaba un
 * renglón, recargaba la página y no pasaba nada, sin ningún error que
 * explicara por qué. Un archivo que miente sobre lo que se publica es
 * peor que uno incómodo de editar.
 *
 * Ahora cada línea cae en uno de tres lugares, y los tres se muestran:
 *
 *   - La **primera**, si no es un punto numerado, es el destacado: la
 *     línea en celeste que va debajo del título. Es opcional, y hoy la
 *     usa solo el Inicial Avanzado para aclarar a quién le aplica.
 *   - Las que arrancan con `N)` son los puntos numerados.
 *   - **Cualquier otra** es un párrafo suelto, que se dibuja en su lugar,
 *     entre los puntos que lo rodean.
 *
 * Ese destacado vivía acá adentro, como un campo `nota` escrito en este
 * archivo, y era la excepción que rompía la regla: se le dijo a la
 * escuela que los Términos se editan desde los `.txt`, y ese renglón no
 * estaba ahí. Ahora sí. No queda ni una palabra de los Términos fuera de
 * `content/terminos/`.
 *
 * Eso último es la red de seguridad: si alguien agrega un párrafo y se
 * olvida de numerarlo, aparece igual. Mal maquetado, tal vez, pero
 * visible, que es lo que permite darse cuenta y corregirlo.
 *
 * Por eso también se sacaron de los `.txt` las líneas del formulario en
 * papel —«ME NOTIFICO...», «*Este campo es obligatorio», «Aceptar»— y el
 * título repetido. No se ocultan por código: directamente no están en el
 * archivo, porque en la web ese papel lo reemplaza la casilla de
 * aceptación del formulario de inscripción.
 */
export function leerTerminos(slug) {
  const documento = documentos.find((doc) => doc.slug === slug);
  if (!documento) return null;

  const crudo = fs.readFileSync(path.join(CARPETA, documento.archivo), "utf8");

  const lineas = crudo
    .split("\n")
    .map((linea) => linea.trim())
    .filter(Boolean);

  /* La primera línea es el encabezado, salvo que sea un punto numerado:
     si el archivo arranca directo en "1)" no hay encabezado y no hay que
     comerse el primer punto. Se saca de la lista antes de recorrerla,
     así no hay que preguntarse en cada vuelta si ya pasó. */
  const encabezado = /^\d+\)/.test(lineas[0] ?? "") ? "" : (lineas.shift() ?? "");

  const bloques = lineas.map((linea) => {
    const coincide = linea.match(/^(\d+)\)\s*(.+)$/s);

    return coincide
      ? { tipo: "punto", numero: Number(coincide[1]), texto: coincide[2].trim() }
      : { tipo: "parrafo", texto: linea };
  });

  return { ...documento, encabezado, bloques };
}
