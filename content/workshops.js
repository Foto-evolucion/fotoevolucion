/**
 * Workshops, seminarios y propuestas complementarias.
 *
 * Solo figura el que el cliente confirmó. El boceto de Cursos listaba
 * además "Fotografía móvil" y "Edición profesional desde cero", pero no
 * están confirmados como propuestas reales de la escuela, así que no se
 * publican.
 *
 * PENDIENTE_CLIENTE: confirmar si esos dos existen, y sumar los demás
 * talleres que dicten.
 */

export const workshops = [
  {
    slug: "fotografia-para-emprendedores",
    nombre: "Fotografía para emprendedores",
    resumen:
      "Aprendé a producir tus propias fotos de producto para redes y tienda online, con los recursos que ya tenés.",
    /* PENDIENTE_CLIENTE: duración, modalidad y contenidos del taller. */
    duracion: "",
    contenidos: [],
  },
];

export const hayWorkshops = workshops.length > 0;
