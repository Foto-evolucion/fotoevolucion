import { site, ANIO_FUNDACION } from "@/content/site";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { resumenGoogle, hayResumen } from "@/content/reviews";
import { preguntas } from "@/content/faq";
import { staff } from "@/content/personas";

/**
 * Datos estructurados (JSON-LD).
 *
 * Es lo que le permite a Google entender que esto es una escuela con
 * dirección, horarios y calificación, en vez de una página cualquiera.
 * Habilita el panel lateral en los resultados y pesa para las búsquedas
 * locales del tipo "escuela de fotografía en Castelar".
 *
 * Solo se declara lo que está confirmado: si un dato falta, se omite la
 * propiedad. Un JSON-LD con datos inventados o con marcadores de relleno
 * es peor que no tenerlo.
 */

const redesActivas = () => Object.values(site.redes).filter(Boolean);

const publicable = (valor) =>
  valor && !String(valor).startsWith("PENDIENTE") ? valor : undefined;

/** La escuela. Va en el layout, así que aparece en todas las páginas. */
export function escuela() {
  const { direccion, atencion } = site;

  const datos = {
    "@context": "https://schema.org",
    /* Los dos tipos a la vez. EducationalOrganization dice qué hace;
       LocalBusiness es el que habilita el paquete local de Google, ese
       bloque con mapa que sale cuando alguien busca "escuela de
       fotografía cerca". Sin él no entramos ahí. */
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${site.url}/#escuela`,
    name: site.nombre,
    alternateName: site.nombreLargo,
    description: site.descripcion,
    url: site.url,
    foundingDate: String(ANIO_FUNDACION),
    address: {
      "@type": "PostalAddress",
      streetAddress: publicable(direccion.calle),
      addressLocality: direccion.localidad,
      addressRegion: direccion.provincia,
      postalCode: publicable(direccion.codigoPostal),
      addressCountry: "AR",
    },
    geo:
      direccion.lat && direccion.lng
        ? {
            "@type": "GeoCoordinates",
            latitude: direccion.lat,
            longitude: direccion.lng,
          }
        : undefined,
    hasMap: site.fichaGoogle || undefined,
    /* Los partidos y localidades desde donde efectivamente llegan
       alumnos. No es una lista inventada para captar búsquedas: son los
       que rodean a Castelar y están a pocos minutos. */
    areaServed: [
      { "@type": "Place", name: "Castelar" },
      { "@type": "Place", name: "Morón" },
      { "@type": "Place", name: "Ituzaingó" },
      { "@type": "Place", name: "Haedo" },
      { "@type": "Place", name: "Ramos Mejía" },
      { "@type": "Place", name: "Villa Sarmiento" },
      { "@type": "Place", name: "Zona Oeste del Gran Buenos Aires" },
    ],
    /* Confirmado en los Términos y Condiciones. */
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "16:30",
      closes: "20:30",
    },
  };

  const email = publicable(site.email);
  if (email) datos.email = email;

  /* La ficha de Google va en sameAs junto con las redes: es lo que le
     dice a Google que este sitio y el negocio de 153 opiniones son la
     misma entidad. Estaba solo en hasMap, que no cumple ese papel. */
  const perfiles = [...redesActivas(), site.fichaGoogle].filter(Boolean);
  if (perfiles.length) datos.sameAs = perfiles;

  /* Calificación real de la ficha de Google. Solo se declara si está
     cargada: inventar una calificación es motivo de penalización. */
  if (hayResumen) {
    datos.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: resumenGoogle.puntuacion,
      reviewCount: resumenGoogle.cantidad,
      bestRating: 5,
    };
  }

  return datos;
}

/** Un curso concreto. Va en /cursos/[slug]. */
export function curso(datosCurso) {
  const duracion = valorPublicable(datosCurso.duracion);

  const datos = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: datosCurso.nombre,
    description: datosCurso.resumen,
    url: `${site.url}/cursos/${datosCurso.slug}`,
    provider: { "@id": `${site.url}/#escuela` },
    inLanguage: "es-AR",
    courseMode: "onsite",
    /* Google pide `offers` para mostrar la ficha enriquecida de curso.
       Se declara que es pago sin poner precio: `category` alcanza, y
       poner un número obligaría a mantenerlo al día en el código. */
    offers: {
      "@type": "Offer",
      category: "Paid",
      url: `${site.url}/cursos/${datosCurso.slug}`,
      availability: "https://schema.org/InStock",
    },
  };

  if (duracion) {
    datos.hasCourseInstance = {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: duracion,
      location: {
        "@type": "Place",
        name: site.nombre,
        address: {
          "@type": "PostalAddress",
          streetAddress: publicable(site.direccion.calle),
          addressLocality: site.direccion.localidad,
          addressRegion: site.direccion.provincia,
          addressCountry: "AR",
        },
      },
    };
  }

  return datos;
}

/** La carrera completa. Va en /carrera. */
export function carreraCompleta() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: carrera.nombre,
    description: carrera.resumen,
    url: `${site.url}/carrera`,
    offers: {
      "@type": "Offer",
      category: "Paid",
      url: `${site.url}/carrera`,
      availability: "https://schema.org/InStock",
    },
    provider: { "@id": `${site.url}/#escuela` },
    inLanguage: "es-AR",
    courseMode: "onsite",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: carrera.duracion,
    },
  };
}

/** Migas de pan, para que el resultado de Google muestre la jerarquía. */
export function migas(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: item.nombre,
      item: `${site.url}${item.href}`,
    })),
  };
}

/**
 * Preguntas frecuentes.
 *
 * Es lo que permite que Google muestre las preguntas desplegables dentro
 * del propio resultado de búsqueda. Solo puede declararse en una página
 * del sitio: repetirlo en varias cuenta como contenido duplicado.
 */
export function faq() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.respuesta,
      },
    })),
  };
}

/** Lista de cursos, para la página /cursos. */
export function listaCursos() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: cursos.map((c, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: c.nombre,
      url: `${site.url}/cursos/${c.slug}`,
    })),
  };
}

/**
 * El equipo docente. Va en /staff.
 *
 * Declara a cada persona con su rol y su perfil público. Le da a esa
 * página entidades propias en vez de ser solo una grilla de fotos, y
 * conecta a cada docente con la escuela.
 *
 * La bio entra sola en cuanto se cargue: no hay que volver acá.
 */
export function equipoDocente() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Equipo docente de ${site.nombre}`,
    itemListElement: staff.map((persona, indice) => {
      const datos = {
        "@type": "Person",
        name: persona.nombre,
        jobTitle: persona.especialidad,
        worksFor: { "@id": `${site.url}/#escuela` },
      };
      if (persona.bio) datos.description = persona.bio;
      if (persona.instagram) datos.sameAs = [persona.instagram];
      if (persona.enlace) datos.url = `${site.url}${persona.enlace}`;

      return { "@type": "ListItem", position: indice + 1, item: datos };
    }),
  };
}
