/**
 * Temarios detallados de los dos cursos, pasados por la escuela el
 * 28/08/2026.
 *
 * Al principio no estaba claro a qué curso correspondía el primero:
 * llegó rotulado como "Curso Inicial" pero abarcaba eventos,
 * e-commerce, nocturna, macro y street, que sonaba a demasiado para un
 * nivel inicial.
 *
 * Al llegar el del Profesional quedó resuelto: son distintos y
 * progresivos. El Profesional retoma cada tema un escalón más arriba
 * ("Introducción al retrato" -> "Retrato beauty, artístico y
 * expresivo"; "El flash: modos TTL y manual" -> "Flash strobits:
 * profundizaremos... estroboscópico") y suma géneros que el Inicial no
 * toca: bodas, newborn, moda, food styling, boliches. Ningún título se
 * repite entre los dos.
 *
 * O sea que la Carrera es, literalmente, los dos temarios juntos.
 *
 * ---
 *
 * Los temas vienen agrupados en bloques. Los temas y sus detalles son
 * de la escuela; los bloques los armamos nosotros, porque cincuenta
 * ítems en una lista plana no hay quien los lea.
 *
 * PENDIENTE_CLIENTE: que Omar valide la agrupación. Los temas no se
 * tocaron, solo se ordenaron.
 *
 * Los títulos cortos se derivan del propio texto, que en su mayoría ya
 * venía como "Título: detalle". El detalle respeta lo que redactaron,
 * con la ortografía normalizada.
 */

export const temarioInicial = [
  {
    bloque: "Técnica fotográfica",
    temas: [
      {
        tema: "Manejo de la cámara",
        detalle: "Dominar el manejo de la cámara y sus accesorios.",
      },
      {
        tema: "Tipos de cámaras",
        detalle: "Reflex, mirrorless y sus diferencias.",
      },
      {
        tema: "La exposición",
        detalle:
          "El obturador y su capacidad creativa: congelar y captar el movimiento.",
      },
      {
        tema: "El diafragma",
        detalle: "Su uso creativo: nitidez y desenfoque.",
      },
      {
        tema: "El ISO",
        detalle:
          "Cómo dominar el ruido en distintas situaciones de luz, como recitales, obras de teatro y fotografía urbana.",
      },
      {
        tema: "Sensores y balance de blanco",
        detalle:
          "El balance de blanco como recurso creativo. Los formatos de archivo: JPG vs RAW.",
      },
      {
        tema: "Fotometría",
        detalle:
          "Modos y tipos de medición. Uso del fotómetro en distintas situaciones de luz.",
      },
      {
        tema: "Cómo enfocar",
        detalle:
          "Sistemas de enfoque y su combinación con la zona de enfoque para cada actividad.",
      },
      {
        tema: "Los objetivos",
        detalle:
          "Distancia focal fija y zoom: cuándo usar el normal, angulares o teleobjetivos.",
      },
    ],
  },
  {
    bloque: "Iluminación",
    temas: [
      {
        tema: "Propiedades de la luz",
        detalle:
          "Cómo se comporta, qué tipo de luz elegir y manejo de la iluminación.",
      },
      {
        tema: "Esquemas de iluminación",
        detalle: "Esquemas con luz continua y flash.",
      },
      {
        tema: "El flash",
        detalle: "Tipos, modo TTL y manual, posibilidades creativas y uso.",
      },
      {
        tema: "Fotografía en estudio",
        detalle: "Luz continua, modificadores de luz y producciones geniales.",
      },
    ],
  },
  {
    bloque: "Composición y lenguaje visual",
    temas: [
      {
        tema: "Composición",
        detalle: "El énfasis, el equilibrio y el dinamismo.",
      },
      { tema: "Puntos de vista", detalle: "Planos y niveles adecuados." },
      {
        tema: "Estilos de fotografía",
        detalle:
          "Bodegón, naturaleza muerta y minimalismo. Conceptos y técnicas.",
      },
      { tema: "Light Painting", detalle: "Pintado y fisiogramas increíbles." },
      {
        tema: "Foto montaje",
        detalle: "Foto montaje en cámara y múltiple exposición.",
      },
    ],
  },
  {
    bloque: "Géneros fotográficos",
    temas: [
      {
        tema: "Introducción al retrato",
        detalle: "Tipos, esquemas de luz natural y manejo de modelo.",
      },
      {
        tema: "Producciones temáticas",
        detalle: "Producciones temáticas para una visión creativa.",
      },
      {
        tema: "Fotografía de eventos",
        detalle: "Equipos, técnica, marketing, configuración y presupuesto.",
      },
      {
        tema: "Fotografía de producto para e-commerce",
        detalle:
          "Estética, fondos, composición, armado e iluminación. Calidad, formatos de entrega y publicación.",
      },
      {
        tema: "Fotografía nocturna de paisaje urbano",
        detalle:
          "Saldremos a fotografiar los edificios de la ciudad con todas sus luces. El equipo, su técnica y el objetivo adecuado. La configuración de la cámara, el histograma y la exposición de referencia.",
      },
      {
        tema: "Fotografiar la luna y los fuegos artificiales",
        detalle: "Qué se necesita y cómo aplicar la técnica.",
      },
      {
        tema: "Macrofotografía",
        detalle: "Accesorios y aplicación creativa, con práctica en clase.",
      },
      { tema: "Street Photography", detalle: "Su técnica y sus conceptos." },
      {
        tema: "Fotografía en blanco y negro",
        detalle:
          "Aplicación, cómo capturarla y sus características. Edición en Camera Raw.",
      },
    ],
  },
  {
    bloque: "Edición y portfolio",
    temas: [
      {
        tema: "Edición en Lightroom y Camera RAW",
        detalle: "Edición inicial en Lightroom y Camera RAW.",
      },
      {
        tema: "La edición creativa",
        detalle:
          "Correcciones, entonados y énfasis. Realzar la expresión, transmitir el mensaje y la emoción.",
      },
      {
        tema: "Tu portfolio fotográfico",
        detalle: "Cómo armar tu portfolio fotográfico para las redes.",
      },
    ],
  },
];

export const temarioProfesional = [
  {
    bloque: "Posproducción avanzada",
    temas: [
      {
        tema: "Edición en Photoshop y ACR",
        detalle:
          "Efectos y montajes. Correcciones y color. Selección y recorte. Alisados, Dodge & Burn, clonados. Capas y máscaras.",
      },
      {
        tema: "Photoshop: la edición como estímulo visual",
        detalle:
          "Montaje publicitario y artístico. Alisado de piel. Ambientación. Colorización y máscaras.",
      },
    ],
  },
  {
    bloque: "Iluminación de estudio y flash",
    temas: [
      {
        tema: "Iluminación de estudio",
        detalle:
          "Flashes y modificadores. Iluminación creativa, strobits, artística y comercial.",
      },
      {
        tema: "Iluminación creativa",
        detalle:
          "Luz negra, proyección frontal. Luz complementaria de colores. High key.",
      },
      {
        tema: "Flash strobits",
        detalle:
          "Profundizaremos en el conocimiento y uso del flash en sus modos TTL y manual, durante el día y la noche. Experimentaremos con el flash estroboscópico y otras técnicas y esquemas con el flash exterior.",
      },
      {
        tema: "Fotografía nocturna de larga exposición",
        detalle: "Técnica y configuración para la larga exposición nocturna.",
      },
    ],
  },
  {
    bloque: "Retrato y dirección de modelos",
    temas: [
      {
        tema: "Books de modelos y previas",
        detalle:
          "Iluminación en exterior y en estudio. Book profesional para bailarines, deportistas y actores. Tomas para e-commerce y lookbook.",
      },
      {
        tema: "Cómo dirigir a los modelos",
        detalle: "Cómo dirigir dinámicamente a los modelos.",
      },
      {
        tema: "Retrato beauty, artístico y expresivo",
        detalle: "El retrato y el ensayo. El retoque y la posproducción.",
      },
      {
        tema: "Fotografía familiar e infantil",
        detalle:
          "Equipo, iluminación y edición. Tipos de fotografía infantil y maternity.",
      },
      {
        tema: "Newborn",
        detalle:
          "Los cuidados. Equipo e iluminación. Técnicas de relajación y poses. Accesorios, props, diademas, mantas y wraps. Fondos, puff y cestos.",
      },
      {
        tema: "Desnudo artístico",
        detalle:
          "El lenguaje del cuerpo. El acercamiento, la estética, la idea y la iluminación.",
      },
    ],
  },
  {
    bloque: "Publicidad, producto y moda",
    temas: [
      {
        tema: "Fotografía publicitaria",
        detalle:
          "Iluminación de bebidas, cristalería y metal. Los alimentos y la pastelería.",
      },
      {
        tema: "Splash y fotografía ultrarrápida",
        detalle:
          "Splash publicitario, roturas creativas (globos, lámparas) y salpicaduras para eventos sociales y books. Configuración y técnica.",
      },
      {
        tema: "Food styling",
        detalle: "El arte de hacer las cosas más apetecibles.",
      },
      {
        tema: "Fotografía de moda y editorial",
        detalle:
          "Concepto, mood board, paleta de color, casting y esquema de iluminación. Desarrollar una campaña de moda y una tapa editorial.",
      },
      {
        tema: "Fotografía conceptual",
        detalle:
          "El poder del lenguaje para crear. El concepto. Preproducción. Esquema de iluminación y edición digital.",
      },
    ],
  },
  {
    bloque: "Eventos y gestión profesional",
    temas: [
      {
        tema: "Fotografía de bodas",
        detalle:
          "Marketing, presupuestos y tipo de cliente. Equipo, planificación, iluminación con luz natural y flash. La preboda o el pre 15. La edición.",
      },
      {
        tema: "Fotografía en boliches",
        detalle:
          "Seteo y enfoque, iluminar con flash y difusores. Entrega y presupuesto.",
      },
      {
        tema: "Redes sociales",
        detalle: "Creación de un perfil profesional. Publicidad y alcances.",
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
 *
 * Cargado el 19/12/2026. Lo que dice el folleto sobre duración,
 * modalidad y turnos coincide con lo que ya estaba en
 * `content/horarios.js` y en `content/courses.js`, salvo los turnos del
 * Profesional, que el folleto tampoco trae.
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
