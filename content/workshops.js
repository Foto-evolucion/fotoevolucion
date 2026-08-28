/**
 * Workshops, seminarios y propuestas complementarias.
 *
 * Los tres están confirmados por la escuela, que además pasó una foto
 * para cada uno. Los textos son los que mandaron: se transcriben tal
 * cual, sin reescribir.
 *
 * PENDIENTE_CLIENTE: duración, modalidad y fechas de cada taller. Sin
 * eso, la página no muestra la línea de duración y el CTA invita a
 * consultar por WhatsApp.
 */

export const workshops = [
  {
    slug: "fotografia-movil",
    nombre: "Fotografía móvil",
    imagen: "workshopMovil",
    resumen:
      "Para vos que te la pasás tomando fotos con tu “Cámara de Bolsillo”. Que te gusta la Fotografía pero no diste tus primeros pasos y no pudiste acceder a una cámara.",
    duracion: "",
    contenidos: [],
  },
  {
    slug: "edicion-fotografica-profesional",
    nombre: "Edición fotográfica profesional desde cero",
    imagen: "workshopEdicion",
    resumen:
      "Llevá tus fotos al siguiente nivel aprendiendo las técnicas de los mejores programas de edición (Camera Raw, Lightroom y Photoshop).",
    duracion: "",
    contenidos: [],
  },
  {
    slug: "fotografia-para-emprendedores",
    nombre: "Fotografía para emprendedores",
    imagen: "workshopEmprendedores",
    resumen:
      "Ideal para emprendedores que quieran hacer fotografías de calidad profesional y publicaciones atractivas para sus productos.",
    duracion: "",
    contenidos: [],
  },
];

export const hayWorkshops = workshops.length > 0;
