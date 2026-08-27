import { site, ANIO_FUNDACION } from "@/content/site";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { resumenGoogle, hayResumen } from "@/content/reviews";
import { preguntas } from "@/content/faq";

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
    "@type": "EducationalOrganization",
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
    areaServed: [
      { "@type": "Place", name: "Castelar" },
      { "@type": "Place", name: "Morón" },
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

  const redes = redesActivas();
  if (redes.length) datos.sameAs = redes;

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
