/**
 * La trayectoria de Omar Perera, para su página.
 *
 * Todo esto sale de su CV, por la diseñadora, y está en la maqueta de
 * diciembre de 2026. Son datos del cliente: no se corrigen ni se
 * reordenan por nuestra cuenta.
 *
 * Vive aparte de `content/personas.js` por tamaño: son más de mil
 * palabras entre premios y currículum, y ahí dentro tapaban al resto
 * del equipo.
 */

/**
 * Los retratos de personalidades que hizo.
 *
 * `imagen` es la clave en content/imagenes.js; `encuadre` dice qué
 * parte se conserva al recortar, porque la cara no siempre está en el
 * centro. La primera va más grande que las otras cuatro.
 */
export const personalidades = [
  {
    nombre: "Patricia Sosa",
    pie: "Retrato de la cantante, 2000.",
    imagen: "directorRetratoPatriciaSosa",
    encuadre: "50% 25%",
    destacada: true,
  },
  {
    nombre: "Cristian Castro",
    pie: "Cobertura de su recital en La Esfinge, 2023.",
    imagen: "directorRetratoCristianCastro",
    encuadre: "50% 50%",
  },
  {
    nombre: "Príncipe Carlos",
    pie: "Su llegada a Metrogas como príncipe de Gales, 1999.",
    imagen: "directorRetratoPrincipeCarlos",
    encuadre: "50% 22%",
  },
  {
    nombre: "Roberto Piazza",
    pie: "Cobertura del lanzamiento de Windows XP, 2001.",
    imagen: "directorRetratoRobertoPiazza",
    encuadre: "50% 40%",
  },
  {
    nombre: "Sebastián Dopazo",
    pie: "Campaña de Hoky’s calzados, 2000.",
    imagen: "directorRetratoSebastianDopazo",
    encuadre: "50% 30%",
  },
];

/**
 * Los premios, agrupados por el concurso o salón que los dio.
 *
 * Cada obra premiada tiene su foto; `imagen` es la clave en
 * content/imagenes.js. Las que todavía no llegaron se dibujan como
 * marcador, y como la lista de cada concurso arranca cerrada, no se ven
 * hasta que alguien la abre.
 */
export const premios = [
  {
    concurso: "35AWARDS",
    periodo: "2021 – 2026 · 3 ediciones",
    obras: [
      {
        que: "Top 35 Mejor Retrato Masculino · Top 35 mejores fotógrafos de Argentina",
        cuando: "6th annual · 2021",
        imagen: "directorObraPremiada01",
      },
      {
        que: "1ª foto de catálogo · Elección del Público · Top 35 Mejor Fotografía Movimiento · Top 10 mejores fotógrafos de Buenos Aires",
        cuando: "7th annual · 2022",
        imagen: "directorObraPremiada02",
      },
      {
        que: "Top 10 mejores fotógrafos de Buenos Aires",
        cuando: "11th annual · 2026",
        imagen: "directorObraPremiada03",
      },
    ],
  },
  {
    concurso: "Federación Argentina de Fotógrafos",
    periodo: "1999 · 2 premios",
    obras: [
      {
        que: "Medalla F.A.F. a la mejor obra argentina",
        cuando: "Salón Internacional · 1999",
        imagen: "directorObraPremiada04",
      },
    ],
  },
  {
    concurso: "Grupo Fotográfico Morón",
    periodo: "1989 · 1 premio",
    obras: [
      {
        que: "Primer premio, Retrato",
        cuando: "1989",
        imagen: "directorObraPremiada05",
      },
    ],
  },
  {
    concurso: "Fotógrafos Hispanos",
    periodo: "2016 – 2018 · 4 premios",
    obras: [
      {
        que: "3er Puesto",
        cuando: "High Key (Vera) · 02/12/2016",
        imagen: "directorObraPremiada06",
      },
      {
        que: "1er Puesto",
        cuando: "Retrato (Ricardo) · 23/01/2018",
        imagen: "directorObraPremiada07",
      },
      {
        que: "2do Puesto",
        cuando: "ByN (Juli) · 05/02/2018",
        imagen: "directorObraPremiada08",
      },
      {
        que: "1er Puesto",
        cuando: "Estudio · 01/03/2018",
        imagen: "directorObraPremiada09",
      },
    ],
  },
  {
    concurso: "Pasión Fotográfica",
    periodo: "2017 · 5 premios",
    obras: [
      {
        que: "1er Puesto",
        cuando: "Retrato Interiores · 23/03/2017",
        imagen: "directorObraPremiada10",
      },
      {
        que: "2do Puesto",
        cuando: "Espacio negativo · 24/04/2017",
        imagen: "directorObraPremiada11",
      },
      {
        que: "1er Puesto",
        cuando: "Azul · 06/09/2017",
        imagen: "directorObraPremiada12",
      },
      {
        que: "2do Puesto",
        cuando: "Ricardo, Locura Natural (ByN) · 15/09/2017",
        imagen: "directorObraPremiada13",
      },
      {
        que: "2do Puesto",
        cuando: "Bokeh · 18/09/2017",
        imagen: "directorObraPremiada14",
      },
    ],
  },
  {
    concurso: "Fotógrafos Latinoamericanos",
    periodo: "2017 – 2026 · 17 premios",
    obras: [
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Retrato · 26/09/2017",
        imagen: "directorObraPremiada15",
      },
      {
        que: "2do Puesto, Cámara de Plata",
        cuando: "Boudoir · 02/10/2017",
        imagen: "directorObraPremiada16",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Color Frío · 21/02/2019",
        imagen: "directorObraPremiada17",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Segundo plano · 21/07/2020",
        imagen: "directorObraPremiada18",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "High Key · 12/09/2020",
        imagen: "directorObraPremiada19",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Frutas y Chocolate · 07/01/2021",
        imagen: "directorObraPremiada20",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Azul · 24/11/2021",
        imagen: "directorObraPremiada21",
      },
      {
        que: "2do Puesto, Cámara de Plata",
        cuando: "Producto · 01/12/2021",
        imagen: "directorObraPremiada22",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Amarillo · 12/04/2022",
        imagen: "directorObraPremiada23",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Azul · 18/04/2022",
        imagen: "directorObraPremiada24",
      },
      {
        que: "2do Puesto, Cámara de Plata",
        cuando: "Tiempo · 23/06/2022",
        imagen: "directorObraPremiada25",
      },
      {
        que: "2do Puesto, Cámara de Plata",
        cuando: "Negro · 29/09/2022",
        imagen: "directorObraPremiada26",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Autorretrato · 02/04/2024",
        imagen: "directorObraPremiada27",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Low Key · 15/05/2024",
        imagen: "directorObraPremiada28",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Botellas · 21/06/2024",
        imagen: "directorObraPremiada29",
      },
      {
        que: "2do Puesto, Cámara de Plata",
        cuando: "Primer plano · 18/11/2025",
        imagen: "directorObraPremiada30",
      },
      {
        que: "1er Puesto, Cámara de Oro",
        cuando: "Colores · 20/05/2026",
        imagen: "directorObraPremiada31",
      },
    ],
  },
  {
    concurso: "Foto Club Córdoba",
    periodo: "2020 · 1 premio",
    obras: [
      {
        que: "Mención de Honor, monocromo",
        cuando: "“Señora” · XIV Salón Nacional de Arte Fotográfico · 2020",
        imagen: "directorObraPremiada32",
      },
    ],
  },
  {
    concurso: "Foto Club Quilmes",
    periodo: "2020 · 1 premio",
    obras: [
      {
        que: "Mención de Honor, monocromo",
        cuando: "“Alma Desnuda” · XXXIV Salón Anual de Arte Fotográfico · 2020",
        imagen: "directorObraPremiada33",
      },
    ],
  },
  {
    concurso: "FotoRevista",
    periodo: "2021 · 2 premios",
    obras: [
      {
        que: "Mención de Jurado",
        cuando: "39° Concurso Mensual · “El Reflejo de tu alma”",
        imagen: "directorObraPremiada34",
      },
      {
        que: "Mención de Jurado",
        cuando: "45° Concurso Mensual · “Volando de Dulzara”",
        imagen: "directorObraPremiada35",
      },
    ],
  },
];

/** Cuántas obras premiadas hay en total, para el registro de imágenes. */
export const OBRAS_PREMIADAS = 35;

/**
 * El currículum, en tres bloques.
 *
 * `visible` marca los que se ven de entrada: el resto aparece al tocar
 * "Ver todo", que es como lo resuelve el diseño para no abrir la página
 * con una lista de cuarenta renglones.
 */
export const curriculum = [
  {
    titulo: "Experiencia",
    items: [
      {
        anio: "1991",
        que: "Ayudante de laboratorio blanco y negro",
        visible: true,
      },
      {
        anio: "1992 – 1994",
        que: "Docente de primer año de Fotografía Profesional",
        visible: true,
      },
      {
        anio: "Desde 1992",
        que: "Director de cursos de Foto Evolución",
        detalle: "1era Escuela de Fotografía Digital Profesional de zona Oeste",
        visible: true,
      },
      {
        anio: "1995 – 2001",
        que: "Docente de segundo año de Fotografía Profesional",
      },
      {
        anio: "1999",
        que: "Seminarista de Mar del Foto",
        detalle: "Charla sobre iluminación en el retrato",
      },
      {
        anio: "2004",
        que: "Seminario de manejo de cámara digital",
        detalle:
          "Para aficionados y profesionales, Proceso TEMPO (30/10 al 20/11)",
      },
      {
        que: "Charlas y talleres en el Foto Club San Justo",
        detalle: "Iluminación Strobist y fotografía nocturna",
      },
      {
        que: "Ciudad de Azul",
        detalle: "Fotografía social y edición en Photoshop",
      },
      {
        que: "Jurado en concursos fotográficos",
        detalle:
          "Instituto Histórico de Morón, Torneos Juveniles Bonaerenses, Universidad Tecnológica",
      },
      {
        anio: "2006",
        que: "Curso de fotografía clínica",
        detalle:
          "Carrera universitaria de especialista en Ortodoncia y Ortopedia Funcional de los Maxilares · Fundación Armando Monti, Universidad de Morón, Facultad de Medicina",
      },
      {
        que: "Dictado de seminarios",
        detalle:
          "Fotografía de moda, publicitaria, formato grande, imagen, producción, retoque y realización digital. Manejo profesional de Photoshop",
      },
      {
        anio: "2015",
        que: "Curso de Fotografía Básico digital",
        detalle: "Colegio de Arquitectos de San Martín",
      },
    ],
  },
  {
    titulo: "Trabajos realizados",
    items: [
      {
        anio: "1997 – 1998",
        que: "Estudio Badia",
        detalle: "Cobertura del programa para Juan Carlos Badia",
        visible: true,
      },
      {
        anio: "2000",
        que: "Hoky’s calzados",
        detalle: "Modelo Sebastián Dopazo · Instagram @s_dopazo",
        visible: true,
      },
      {
        anio: "2000",
        que: "Sucre – Botero calzados",
        detalle: "Campaña, afiche y desfiles",
        visible: true,
      },
      {
        anio: "1999 – 2001",
        que: "Chatelet",
        detalle: "Catálogos · Modelos Daniela Cardone y Carmen Yazalde",
      },
      {
        anio: "2000",
        que: "Marcyn Lencería",
        detalle: "Modelo Carmen Yazalde · Puntos de venta",
      },
      { que: "Clementoni Amoblamientos", detalle: "Para Ti Decoraciones" },
      { que: "Kioscos Manolo", detalle: "Fotografía para catálogos" },
      { que: "Cabriolait Alimentos Naturales" },
      { anio: "2001", que: "Plásticos Arenales" },
      {
        anio: "2001",
        que: "De Walt Herramientas",
        detalle: "Publicidad, cartel",
      },
      { que: "Mayorista Orensano", detalle: "Productos 214" },
      { anio: "2002 – 2006", que: "Amoblamientos Campi" },
      { que: "Distribuidora de Panchos y Hamburguesas Nadisa" },
      { que: "SPA-CIAL Yacht Spa", detalle: "Catálogo promocional" },
      {
        anio: "1999",
        que: "Metro gas",
        detalle:
          "Fotografía de instalaciones de la nueva sede central y cobertura de la llegada del príncipe Carlos de Gales (actual rey Carlos III del Reino Unido)",
      },
      {
        anio: "2001 – 2019",
        que: "Tecno Center",
        detalle: "Fotografía de productos",
      },
      {
        anio: "2004 – 2011",
        que: "Natura Cosméticos",
        detalle: "Publicidad, catálogo y eventos",
      },
      {
        que: "Acer Brag, Proceso del Acero",
        detalle: "Fotografía aérea y eventos",
      },
      { que: "DUE Heladería" },
      {
        anio: "2001",
        que: "Lanzamiento internacional de Windows XP",
        detalle: "Cobertura de evento",
      },
      {
        que: "Bodegas Bournett",
        detalle: "San Rafael, Mendoza · Fotografía publicitaria",
      },
      { que: "El Mueble S.R.L.", detalle: "Muebles de diseño" },
      {
        que: "Gnomos Producciones",
        detalle: "Gigantografía de paisajes para canal de TV",
      },
      {
        que: "Rouge Internacional",
        detalle: "Publicidad y eventos institucionales",
      },
      { que: "Cocinas Turena" },
      {
        que: "Body Sculpt",
        detalle: "Ropa deportiva · Fotografía para catálogo",
      },
      {
        que: "New Media Productos Internacionales",
        detalle: "Fotografía de productos",
      },
      {
        que: "Tostadas Manieri",
        detalle: "Fotografía publicitaria para packaging",
      },
      { que: "Tostadas Riera" },
      { anio: "2023", que: "Recital Cristian Castro", detalle: "La Esfinge" },
    ],
  },
  {
    titulo: "Reconocimientos",
    items: [
      {
        anio: "1989",
        que: "Primer premio Retrato",
        detalle: "Grupo Fotográfico Morón",
        visible: true,
      },
      {
        anio: "1999",
        que: "Primer medallón Dorado (monocromo)",
        detalle: "Salón Internacional Foto Club Bs. As.",
        visible: true,
      },
      {
        anio: "1999",
        que: "Medalla F.A.F. a la mejor obra argentina",
        detalle: "Salón Internacional Foto Club Bs. As.",
        visible: true,
      },
      {
        anio: "2020",
        que: "Mención de Honor, monocromo (“Señora”)",
        detalle: "XIV Salón Nacional de Arte Fotográfico, Foto Club Córdoba",
      },
      {
        anio: "2020",
        que: "Mención de Honor, monocromo (“Alma Desnuda”)",
        detalle: "XXXIV Salón Anual de Arte Fotográfico, Foto Club Quilmes",
      },
      {
        anio: "2021",
        que: "Mención de Jurado, “El Reflejo de tu alma”",
        detalle: "39° Concurso Mensual FotoRevista",
      },
      {
        anio: "2021",
        que: "Mención de Jurado, “Volando de Dulzara”",
        detalle: "45° Concurso Mensual FotoRevista",
      },
      {
        anio: "2021",
        que: "Top 35 Mejor Retrato Masculino",
        detalle:
          "Top 35 mejores fotógrafos de Argentina · 6th annual international photography contest 35AWARDS",
      },
      {
        anio: "2022",
        que: "1ª foto de catálogo seleccionada y Elección del Público",
        detalle:
          "Top 35 Mejor Fotografía Movimiento · Top 35 mejores fotógrafos de Argentina · Top 10 mejores fotógrafos de Buenos Aires · 7th annual 35AWARDS",
      },
      {
        anio: "2026",
        que: "Top 10 mejores fotógrafos de Buenos Aires",
        detalle: "11th annual international photography contest 35AWARDS",
      },
      {
        anio: "02/12/2016",
        que: "3er Puesto",
        detalle: "Fotógrafos Hispanos · High Key (Vera)",
      },
      {
        anio: "23/03/2017",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · Tentaciones",
      },
      {
        anio: "23/03/2017",
        que: "1er Puesto",
        detalle: "Pasión Fotográfica · Retrato Interiores",
      },
      {
        anio: "15/04/2017",
        que: "Mención Especial",
        detalle: "Fotógrafos Latinoamericanos · High Key",
      },
      {
        anio: "24/04/2017",
        que: "2do Puesto",
        detalle: "Pasión Fotográfica · Espacio negativo",
      },
      {
        anio: "06/09/2017",
        que: "1er Puesto",
        detalle: "Pasión Fotográfica · Azul",
      },
      {
        anio: "15/09/2017",
        que: "2do Puesto",
        detalle: "Pasión Fotográfica · Ricardo, Locura Natural (ByN)",
      },
      {
        anio: "18/09/2017",
        que: "2do Puesto",
        detalle: "Pasión Fotográfica · Bokeh",
      },
      {
        anio: "26/09/2017",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Retrato",
      },
      {
        anio: "02/10/2017",
        que: "2do Puesto, Cámara de Plata",
        detalle: "Fotógrafos Latinoamericanos · Boudoir",
      },
      {
        anio: "23/01/2018",
        que: "1er Puesto",
        detalle: "Fotógrafos Hispanos · Retrato (Ricardo)",
      },
      {
        anio: "05/02/2018",
        que: "2do Puesto",
        detalle: "Fotógrafos Hispanos · ByN (Juli)",
      },
      {
        anio: "01/03/2018",
        que: "1er Puesto",
        detalle: "Fotógrafos Hispanos · Estudio",
      },
      {
        anio: "21/02/2019",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Color Frío",
      },
      {
        anio: "29/04/2019",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · Ancianos",
      },
      {
        anio: "13/11/2019",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · Colores Cálidos",
      },
      {
        anio: "27/11/2019",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · Blanco y Negro",
      },
      {
        anio: "21/07/2020",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Segundo plano",
      },
      {
        anio: "12/09/2020",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · High Key",
      },
      {
        anio: "07/01/2021",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Frutas y Chocolate",
      },
      {
        anio: "24/11/2021",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Azul",
      },
      {
        anio: "01/12/2021",
        que: "2do Puesto, Cámara de Plata",
        detalle: "Fotógrafos Latinoamericanos · Producto",
      },
      {
        anio: "12/04/2022",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Amarillo",
      },
      {
        anio: "18/04/2022",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Azul",
      },
      {
        anio: "05/05/2022",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · Gotas",
      },
      {
        anio: "23/06/2022",
        que: "2do Puesto, Cámara de Plata",
        detalle: "Fotógrafos Latinoamericanos · Tiempo",
      },
      {
        anio: "09/08/2022",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · Retrato ByN",
      },
      {
        anio: "29/09/2022",
        que: "2do Puesto, Cámara de Plata",
        detalle: "Fotógrafos Latinoamericanos · Negro",
      },
      {
        anio: "02/04/2024",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Autorretrato",
      },
      {
        anio: "15/05/2024",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Low Key",
      },
      {
        anio: "28/05/2024",
        que: "3er Puesto, Cámara Bronce",
        detalle: "Fotógrafos Latinoamericanos · High Key",
      },
      {
        anio: "21/06/2024",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Botellas",
      },
      {
        anio: "18/11/2025",
        que: "2do Puesto, Cámara de Plata",
        detalle: "Fotógrafos Latinoamericanos · Primer plano",
      },
      {
        anio: "20/05/2026",
        que: "1er Puesto, Cámara de Oro",
        detalle: "Fotógrafos Latinoamericanos · Colores",
      },
      {
        que: "Aceptaciones",
        detalle:
          "The National Photographic Art Society of Sri Lanka (2000), Foto Club San Fernando (2000), Foto Club Luján, Salón Nacional General Rodríguez (2014) y otros",
      },
    ],
  },
];
