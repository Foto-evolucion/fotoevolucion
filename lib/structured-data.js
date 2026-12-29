import { site, ANIO_FUNDACION, whatsappNumero } from "@/content/site";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { resumenGoogle, hayResumen } from "@/content/reviews";
import { preguntas } from "@/content/faq";
import { staff, director } from "@/content/personas";
import { workshops } from "@/content/workshops";
import { imagen } from "@/content/imagenes";

/**
 * Datos estructurados (JSON-LD).
 *
 * Es lo que le permite a Google entender que esto es una escuela con
 * dirección, horarios y calificación, en vez de una página cualquiera.
 * Habilita el panel lateral en los resultados y pesa para las búsquedas
 * locales del tipo "escuela de fotografía en Morón".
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
    /* El mismo número que ya está en el pie y en cada botón de WhatsApp,
       pero declarado como el teléfono DEL NEGOCIO. Así Google ata nombre,
       dirección y teléfono como una sola entidad y confirma que el sitio
       y la ficha son el mismo lugar, que es justo lo que tiene que volver
       a resolver después de una mudanza.

       En formato internacional, que es como lo pide schema.org. Si el
       número no está cargado en el entorno, la propiedad no se declara. */
    telephone: whatsappNumero ? `+${whatsappNumero}` : undefined,
    /* La misma imagen que se ve al compartir el sitio. Google la pide
       para poder armar algunos resultados enriquecidos; sin ella
       simplemente no los muestra. */
    image: `${site.url}/opengraph-image`,
    /*
      El logo, que es distinto de `image` aunque las dos sean imágenes.

      `image` es una foto del lugar o lo que se muestra al compartir;
      `logo` es la marca, y es la que Google puede poner en el panel
      lateral cuando reconoce a la escuela como entidad. Son propiedades
      separadas justamente porque cumplen papeles distintos, y hasta acá
      solo estaba la primera.

      Va el isotipo y no el logo horizontal: Google pide que el logo se
      lea bien recortado en cuadrado, y uno de 1551x453 se corta. El
      isotipo es de 1400x1400, bastante arriba del mínimo de 112.
    */
    logo: `${site.url}/brand/isotipo.png`,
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
       que rodean a la escuela y están a pocos minutos.

       Primero el propio, que es donde está la sede. Castelar sigue en la
       lista después de la mudanza: es la localidad vecina dentro del
       mismo partido y de ahí viene buena parte de los alumnos. */
    areaServed: [
      { "@type": "Place", name: "Morón" },
      { "@type": "Place", name: "Castelar" },
      { "@type": "Place", name: "Haedo" },
      { "@type": "Place", name: "El Palomar" },
      { "@type": "Place", name: "Ituzaingó" },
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

  /* La direccion de correo NO va en los datos estructurados.

     Google ya tiene el contacto de la escuela por la ficha de Google
     Business, que va mas abajo en `sameAs`. Aca no sumaba nada y en
     cambio dejaba la direccion servida y ya parseada para cualquiera que
     raspe el JSON-LD, que es de donde mas facil se cosecha. */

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
 * El staff. Va en /staff.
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
    name: `Staff de ${site.nombre}`,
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

/**
 * Los workshops. Va en /workshops.
 *
 * Se declaran como cursos, igual que el Inicial y el Profesional: son
 * formación que la escuela dicta, solo que corta. Sin esto eran la
 * única oferta formativa del sitio que Google no reconocía como tal.
 *
 * Cada uno apunta a su ancla dentro de la página, así tiene dirección
 * propia aunque no tenga página propia.
 *
 * No llevan `hasCourseInstance` porque todavía falta su duración. En
 * cuanto la escuela la pase, se suma acá y quedan completos.
 */
export function listaWorkshops() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Workshops de ${site.nombre}`,
    itemListElement: workshops.map((taller, indice) => {
      const url = `${site.url}/workshops#${taller.slug}`;

      return {
        "@type": "ListItem",
        position: indice + 1,
        item: {
          "@type": "Course",
          name: taller.nombre,
          description: taller.resumen,
          url,
          provider: { "@id": `${site.url}/#escuela` },
          inLanguage: "es-AR",
          courseMode: "onsite",
          offers: {
            "@type": "Offer",
            category: "Paid",
            url,
            availability: "https://schema.org/InStock",
          },
        },
      };
    }),
  };
}

/**
 * Omar Perera. Va en /director.
 *
 * Existía solo como un ítem dentro del listado de /staff. Acá tiene su
 * propia ficha, ligada a la escuela como fundador y director: es el
 * nombre de la marca y quien carga los años de trayectoria.
 *
 * La trayectoria entra sola en cuanto se cargue en content/personas.js.
 */
export function fichaDirector() {
  const datos = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/director#omar`,
    name: director.nombre,
    jobTitle: director.rol,
    description: director.parrafos?.[0],
    url: `${site.url}/director`,
    worksFor: { "@id": `${site.url}/#escuela` },
    knowsAbout: "Fotografía",
  };

  if (director.instagram) datos.sameAs = [director.instagram];

  const retrato = imagen(director.imagen);
  if (retrato?.src) datos.image = `${site.url}${retrato.src}`;

  if (director.trayectoria?.length) {
    datos.hasCredential = director.trayectoria.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item,
    }));
  }

  return datos;
}
