/**
 * Workshops y propuestas complementarias.
 *
 * Los tres están confirmados por la escuela, que además pasó una foto
 * para cada uno. Los textos son los que mandaron: se transcriben tal
 * cual, sin reescribir.
 *
 * El segundo se llama "Edición fotográfica" y no "Edición fotográfica
 * profesional", que es como lo habían escrito antes: el diseño de
 * diciembre, que el cliente aprobó, usa el nombre corto.
 *
 * PENDIENTE_CLIENTE: duración, modalidad y fechas de cada taller. Sin
 * eso, los tres aparecen con la chapa de "Próximamente" y un botón que
 * abre WhatsApp pidiendo aviso. `duracion` y `contenidos` están vacíos
 * y hoy no los lee nadie: quedan por si llegan los datos.
 */

export const workshops = [
  {
    slug: "fotografia-movil",
    nombre: "Fotografía con celular",
    imagen: "workshopMovil",
    resumen:
      "Para vos que te la pasás tomando fotos con tu “Cámara de Bolsillo”. Que te gusta la Fotografía, pero no diste tus primeros pasos.",
    duracion: "",
    contenidos: [],
  },
  {
    slug: "edicion-fotografica-profesional",
    nombre: "Edición fotográfica",
    imagen: "workshopEdicion",
    resumen:
      "Llevá tus fotos al siguiente nivel aprendiendo las técnicas de edición en Camera Raw, Lightroom y Photoshop.",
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
