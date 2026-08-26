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

export const cursos = [
  {
    slug: "inicial",
    nombre: "Curso Inicial",
    subtitulo: "Bases fotográficas y técnicas avanzadas",
    eyebrow: "Nivel inicial",
    duracion: "9 meses",
    duracionNota: "Programa completo",
    modalidad: "Presencial en Castelar",
    cursada: "Una vez por semana, 3 horas",
    requisito: null,
    imagen: "cursoInicial",
    resumen:
      "El punto de partida para quienes quieren dominar su cámara. Un recorrido desde lo técnico hasta lo expresivo, pensado para construir bases sólidas.",
    descripcion:
      "Diseñado para quienes están empezando. Vas a aprender los fundamentos técnicos y creativos necesarios para manejar tu cámara con criterio y empezar a contar historias con imágenes.",
    destacados: [
      "Manejo de cámara y exposición",
      "Composición y lenguaje visual",
      "Introducción al revelado digital",
    ],
    /* Temario del boceto de Curso Inicial. PENDIENTE_CLIENTE: que Omar
       lo revise antes de publicar. */
    temario: [
      "Cámara y exposición",
      "Obturador",
      "Diafragma",
      "ISO",
      "Composición",
      "Iluminación",
      "Flash",
      "Fotografía nocturna",
      "Fotografía de producto",
      "Edición",
    ],
    /* Confirmado en los Términos y Condiciones del curso. */
    certificacion:
      "Al terminar podés solicitar el Certificado de Aprobación del Curso Inicial, cumpliendo con el 80% de asistencia, los trabajos aprobados y el curso al día.",
    terminos: "curso-inicial",
  },
  {
    slug: "profesional",
    nombre: "Curso Profesional",
    subtitulo: "Especialización y flujo de trabajo profesional",
    eyebrow: "Nivel avanzado",
    duracion: "10 meses",
    modalidad: "Presencial en Castelar",
    cursada: "Una vez por semana, 3 horas",
    /* Se muestra como aviso destacado antes del temario. */
    requisito: "Curso Inicial completo",
    imagen: "cursoProfesional",
    resumen:
      "Para quienes ya tienen las bases y buscan especializarse. Técnica avanzada, iluminación de estudio y gestión de proyectos fotográficos.",
    descripcion:
      "Orientado a quienes buscan convertir la fotografía en su profesión. Se profundiza en técnica, iluminación de estudio y en un flujo de trabajo de alta calidad de punta a punta.",
    destacados: [
      "Iluminación de estudio avanzada",
      "Fotografía de producto y moda",
      "Edición profesional y flujo de trabajo",
    ],
    /* PENDIENTE_CLIENTE: falta el temario detallado del nivel. */
    temario: [],
    /* Confirmado en los Términos y Condiciones del curso. */
    certificacion:
      "Al terminar podés recibir el Diploma de Fotógrafo/a Profesional, cumpliendo con el 80% de asistencia, el curso al día, los trabajos prácticos aprobados y el examen teórico final.",
    terminos: "curso-profesional",
  },
];

export const carrera = {
  nombre: "Carrera de Fotografía",
  eyebrow: "Formación integral",
  duracion: "2 años",
  imagen: "carrera",
  resumen:
    "La formación más completa: integra el Curso Inicial y el Profesional en un recorrido de dos años, con desarrollo de portafolio propio.",
  descripcion:
    "Un recorrido de dos años que combina teoría, práctica intensiva y acompañamiento para que egreses con un portafolio propio y las herramientas para ejercer.",
  destacados: [
    "Dominio técnico completo del medio",
    "Historia y estética de la imagen",
    "Proyecto final y portafolio profesional",
  ],
};

export function cursoPorSlug(slug) {
  return cursos.find((curso) => curso.slug === slug);
}

/** Devuelve el dato solo si está cargado, para no imprimir el marcador. */
export function valorPublicable(valor) {
  return valor && !String(valor).startsWith("PENDIENTE") ? valor : null;
}
