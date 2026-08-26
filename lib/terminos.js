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
 *      nuestra cuenta.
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
    /* Variante de arranque a mitad de mes del mismo Curso Inicial: no es
       un curso público distinto, pero tiene sus propias condiciones. */
    nota: "Aplica a quienes ingresan al Curso Inicial con el ciclo ya comenzado.",
  },
  {
    slug: "curso-profesional",
    titulo: "Curso Profesional",
    archivo: "curso-profesional.txt",
  },
];

/**
 * Convierte el texto plano en estructura.
 * Separa el encabezado, el título y los puntos numerados "N)".
 */
export function leerTerminos(slug) {
  const documento = documentos.find((doc) => doc.slug === slug);
  if (!documento) return null;

  const crudo = fs.readFileSync(path.join(CARPETA, documento.archivo), "utf8");

  const lineas = crudo
    .split("\n")
    .map((linea) => linea.trim())
    .filter(Boolean);

  const puntos = [];
  let encabezado = "";

  for (const linea of lineas) {
    const coincide = linea.match(/^(\d+)\)\s*(.+)$/s);

    if (coincide) {
      puntos.push({ numero: Number(coincide[1]), texto: coincide[2].trim() });
      continue;
    }

    // Las dos últimas líneas del .txt son del formulario en papel.
    if (
      linea.startsWith("ME NOTIFICO") ||
      linea.startsWith("*Este campo") ||
      linea === "Aceptar" ||
      linea.startsWith("Términos y Condiciones")
    ) {
      continue;
    }

    if (!puntos.length && !encabezado) encabezado = linea;
  }

  return { ...documento, encabezado, puntos };
}

export function leerTodos() {
  return documentos.map((doc) => leerTerminos(doc.slug));
}
