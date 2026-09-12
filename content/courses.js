/**
 * Cursos y carrera.
 *
 * Cada entrada genera su propia página estática en /cursos/[slug].
 * Sumar un curso es agregar un objeto acá: no hay que crear archivos.
 *
 * El "Curso Inicial Avanzado" no figura como curso público: según el
 * cliente es una variante de arranque a mitad de mes del mismo Curso
 * Inicial, no una formación distinta. Sí tiene sus propios Términos y
 * Condiciones, que se sirven desde el flujo de inscripción.
 */

import { temarioInicial, temarioProfesional } from "./temarios";

export const cursos = [
  {
    slug: "inicial",
    nombre: "Curso Inicial",
    subtitulo: "Bases fotográficas y técnicas avanzadas",
    eyebrow: "Nivel inicial",
    duracion: "9 meses",
    duracionNota: "Programa completo",
    modalidad: "Presencial",
    cursada: "Una vez por semana, 3 horas",
    requisito: null,
    imagen: "cursoInicial",
    /* Esto es lo que se ve en la home y en la tarjeta de /cursos. También
       alimenta la meta description de esta página (ver generateMetadata
       más abajo, que toma la primera oración). */
    resumen:
      "Aprendé desde cero, de manera clara y sencilla, con el Curso Inicial. Vas a aprender las bases fotográficas y las técnicas avanzadas para que tus fotos den un cambio increíble.",
    descripcion:
      "Diseñado para quienes están empezando. Vas a aprender los fundamentos técnicos y creativos necesarios para manejar tu cámara con criterio y empezar a contar historias con imágenes.",
    destacados: [
      "Manejo de cámara y composición",
      "Introducción al revelado digital",
      "Aplicación de luz continua y flash",
    ],
    /* El temario real vive en content/temarios.js, agrupado en
       bloques. Acá solo se referencia. */
    temario: temarioInicial,
    /* Encabeza el temario. Nombra los bloques reales del curso, que es lo
       que diferencia a uno del otro: antes los dos cursos decian la misma
       frase y solo cambiaba el numero de temas. */
    temarioResumen: "Técnica, luz, composición y revelado",
    /* Solo qué se obtiene. Las condiciones —asistencia, trabajos
       aprobados, curso al día— viven en las preguntas frecuentes y en las
       condiciones de cursada: repetirlas acá recarga la página con letra
       chica que nadie vino a leer. */
    certificacion:
      "Al terminar podés solicitar el Certificado de Aprobación del Curso Inicial.",
    terminos: "curso-inicial",
  },
  {
    slug: "profesional",
    nombre: "Curso Profesional",
    subtitulo: "Dominio y Producción",
    eyebrow: "Nivel profesional",
    duracion: "10 meses",
    modalidad: "Presencial",
    cursada: "Una vez por semana, 3 horas",
    /* Se muestra como aviso destacado antes del temario. */
    requisito: "Curso Inicial completo",
    imagen: "cursoProfesional",
    resumen:
      "Para quienes ya tienen las bases y busquen capturar momentos con total dominio, calidad técnica y creatividad.",
    descripcion:
      "Orientado a quienes buscan convertir la fotografía en su profesión. Se profundiza en técnica, iluminación de estudio y en un flujo de trabajo de alta calidad de punta a punta.",
    destacados: [
      "Dominio completo de la iluminación",
      "Edición y postproducción especializada",
      "Producción y dirección",
    ],
    temario: temarioProfesional,
    temarioResumen: "Estudio, retrato, publicidad y posproducción",
    /* Solo qué se obtiene. Las condiciones —asistencia, trabajos
       aprobados, curso al día— viven en las preguntas frecuentes y en las
       condiciones de cursada: repetirlas acá recarga la página con letra
       chica que nadie vino a leer. */
    certificacion:
      "Al terminar podés recibir el Diploma de Fotógrafo/a Profesional.",
    terminos: "curso-profesional",
  },
];

export const carrera = {
  nombre: "Carrera de Fotografía",
  eyebrow: "Formación integral",
  duracion: "2 años",
  imagen: "carrera",
  resumen:
    "Integra el Curso Inicial y Profesional en un recorrido diseñado para desarrollarte desde las bases. Vas a adquirir las herramientas necesarias para resolver con seguridad cualquier desafío fotográfico.",
  descripcion:
    "Un recorrido de dos años que combina teoría, práctica intensiva y acompañamiento para que egreses con un portafolio propio y las herramientas para ejercer.",
  destacados: [
    "Dominio técnico completo",
    "Producción fotográfica integral",
    "Flujo de postproducción completo",
  ],
};

export function cursoPorSlug(slug) {
  return cursos.find((curso) => curso.slug === slug);
}

/** Devuelve el dato solo si está cargado, para no imprimir el marcador. */
export function valorPublicable(valor) {
  return valor && !String(valor).startsWith("PENDIENTE") ? valor : null;
}
