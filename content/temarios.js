/**
 * Temarios de los dos cursos.
 *
 * Salen del folleto en PDF que pasó la escuela el 19/12/2026 —el mismo
 * que el sitio ofrece para descargar, ver `temarioPdf` al final—. Los
 * temas y sus detalles son textuales; solo se normalizó la ortografía y
 * se pasó a punto final lo que en el folleto venía sin él.
 *
 * **Reemplazan a los que habían llegado el 28/08/2026**, que tenían
 * cincuenta temas contra los treinta y seis de ahora. No es que el
 * folleto resuma: hay temas que ya no están —Foto montaje, Street
 * Photography, blanco y negro, Newborn, Desnudo artístico, Food
 * styling, moda y editorial, conceptual, Redes sociales— y dos que
 * antes no estaban, Creatividad y El ensayo fotográfico. El folleto es
 * posterior y es el que la escuela reparte, así que es el que vale. Lo
 * anterior queda en el historial de git, en el commit 69663bc.
 *
 * Los bloques también son del folleto y ya no nuestros: el Inicial
 * viene partido en "Bases fotográficas" y "Técnicas avanzadas", que son
 * sus dos niveles reales. **Eso cierra el pendiente de que Omar validara
 * la agrupación**: la agrupación ahora es suya.
 *
 * El Profesional va en un solo bloque, como en el folleto.
 */

export const temarioInicial = [
  {
    bloque: "Bases fotográficas",
    temas: [
      {
        tema: "Dominar el manejo de la cámara y sus accesorios",
        detalle: "",
      },
      {
        tema: "La exposición",
        detalle:
          "El obturador y su capacidad creativa: congelar y captar el movimiento. El diafragma y su uso creativo: nitidez y desenfoque. El ISO: cómo dominar el ruido en distintas situaciones de luz, como recitales, obras de teatro y fotografía urbana.",
      },
      {
        tema: "Los sensores",
        detalle:
          "El balance de blanco como recurso creativo y los formatos de archivo .JPG vs .RAW.",
      },
      {
        tema: "Propiedades de la luz",
        detalle:
          "Cómo se comporta, qué tipo de luz elegir y manejo de la iluminación.",
      },
      {
        tema: "Edición en Lightroom y Camera RAW",
        detalle: "Nivel inicial.",
      },
      {
        tema: "Tipos de cámaras",
        detalle: "Réflex, mirrorless y sus diferencias.",
      },
      {
        tema: "Puntos de vista, planos y niveles adecuados",
        detalle: "",
      },
      {
        tema: "Modos de enfoque",
        detalle:
          "Sistemas de enfoque y su combinación con la zona de enfoque para cada actividad.",
      },
      {
        tema: "Fotometría",
        detalle:
          "Modos y tipos de medición, uso del fotómetro en distintas situaciones de luz.",
      },
      {
        tema: "Los tipos de objetivos",
        detalle:
          "Distancia focal fija y zoom: cuándo usar el normal, los angulares o los teleobjetivos.",
      },
      {
        tema: "Composición fotográfica",
        detalle:
          "Formato de la toma (horizontal o vertical), modos de hacer énfasis, equilibrio y dinamismo.",
      },
      {
        tema: "Producciones en estudio equipado",
        detalle: "",
      },
      {
        tema: "Light Painting",
        detalle: "Pintado y fisiogramas.",
      },
      {
        tema: "Cómo armar tu portfolio fotográfico para las redes",
        detalle: "",
      },
      {
        tema: "Estilos de fotografía",
        detalle:
          "Bodegón, naturaleza muerta y minimalismo: conceptos y técnicas.",
      },
    ],
  },
  {
    bloque: "Técnicas avanzadas",
    temas: [
      {
        tema: "Introducción al retrato",
        detalle: "Tipos, esquemas de luz natural y manejo de modelo.",
      },
      {
        tema: "Creatividad",
        detalle:
          "Técnicas para desarrollar la creación y lograr una fotografía creativa; ejercitar y estimular la imaginación.",
      },
      {
        tema: "Producciones temáticas",
        detalle: "Para una visión creativa.",
      },
      {
        tema: "El flash",
        detalle: "Tipos de flashes, modos, posibilidades creativas y su forma de uso.",
      },
      {
        tema: "Macrofotografía",
        detalle: "Accesorios y aplicación creativa con práctica en clase.",
      },
      {
        tema: "La edición creativa",
        detalle:
          "Correcciones, entonados y énfasis, realzar la expresión, transmitir el mensaje y la emoción.",
      },
      {
        tema: "Fotografía de eventos",
        detalle:
          "Equipos, técnica, preparación, marketing, configuración y presupuesto.",
      },
      {
        tema: "Fotografía nocturna de paisaje urbano",
        detalle:
          "Saldremos a fotografiar los edificios de la ciudad con todas sus luces: el equipo necesario, su técnica y el objetivo adecuado, la configuración de la cámara para fotografía de noche, el histograma para medir y la exposición de referencia.",
      },
      {
        tema: "Fotografía de productos para e-commerce",
        detalle:
          "Estética, fondos, composición, armado e iluminación, calidad, formatos de entrega y publicación.",
      },
    ],
  },
];

export const temarioProfesional = [
  {
    bloque: "Contenidos del Curso Profesional",
    temas: [
      {
        tema: "Edición en Lightroom y ACR",
        detalle:
          "Efectos creativos, correcciones y color, selección y recorte, alisados de piel, dodge & burn, clonados, máscaras, intersecar.",
      },
      {
        tema: "Books de modelos y previas",
        detalle:
          "Iluminación en exterior y en estudio, polas, composit y book profesional (bailarines, deportistas, actores), tomas para e-commerce y lookbook.",
      },
      {
        tema: "Splash y fotografía ultrarrápida",
        detalle:
          "Splash publicitario, roturas creativas, salpicaduras para eventos sociales, bares, boliches y books; configuración y técnica.",
      },
      {
        tema: "Fotografía de bodas",
        detalle:
          "Marketing, presupuestos y tipo de cliente, equipo, planificación, iluminación con luz natural y flash, la pre boda o el pre 15, la edición.",
      },
      {
        tema: "Dirección de modelos",
        detalle:
          "Cómo dirigir a los modelos, el dinamismo en las poses y la forma de trabajar.",
      },
      {
        tema: "Fotografía en boliches",
        detalle:
          "Seteo y enfoque, iluminar con flash y difusores, entrega y presupuesto.",
      },
      {
        tema: "Fotografía familiar e infantil",
        detalle:
          "Equipo, iluminación y edición; tipos de fotografía infantil y maternity.",
      },
      {
        tema: "Fotografía publicitaria",
        detalle: "Iluminación de bebidas, cristalería y metal.",
      },
      {
        tema: "Fotografía gastronómica",
        detalle: "Tipos, planos, equipos.",
      },
      {
        tema: "Iluminación profesional",
        detalle:
          "Esquemas de iluminación artística, comercial, creativa y strobists.",
      },
      {
        tema: "Retrato beauty, artístico, expresivo",
        detalle: "La conexión.",
      },
      {
        tema: "El ensayo fotográfico",
        detalle: "Narrar sin palabras. El retoque y la postproducción, y más.",
      },
    ],
  },
];

/** El temario de cada curso, para que la página pida el suyo por slug. */
export const temarioPorCurso = {
  inicial: temarioInicial,
  profesional: temarioProfesional,
};

/**
 * El temario en PDF, tal como lo armó la escuela.
 *
 * Es **uno solo para los dos cursos**: el folleto trae el Inicial y el
 * Profesional, más la comparación entre hacer un curso o la carrera
 * completa. Así que todos los botones de "descargar temario" del sitio
 * —los de cada ficha de curso y el de la carrera— bajan este mismo
 * archivo. Si alguna vez se parte en dos, acá se agrega el segundo y se
 * cambia solo quien lo pida.
 *
 * `nombre` es con el que se guarda en la computadora de quien lo baja,
 * y por eso dice de qué escuela es: en la carpeta de descargas, un
 * "temario.pdf" suelto no se distingue de ningún otro.
 */
export const temarioPdf = {
  ruta: "/descargas/Temario-Carrera-Foto-Evolucion.pdf",
  nombre: "Temario - Foto Evolución.pdf",
  /* Para decirlo al lado del enlace: quien va a bajar algo agradece
     saber de antemano cuánto pesa y cuántas páginas son. */
  paginas: 4,
  peso: "811 KB",
};

/** Cuántos temas tiene un temario, sumando todos sus bloques. */
export const contarTemas = (temario) =>
  temario.reduce((total, grupo) => total + grupo.temas.length, 0);
