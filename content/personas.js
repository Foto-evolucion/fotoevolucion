/**
 * Director y equipo de Foto Evolución.
 *
 * Datos provistos por la escuela. Los tres docentes que traían los
 * bocetos (María González, Carlos Ruiz y Laura Méndez) eran inventados
 * por la herramienta de prototipado y no se migraron.
 *
 * Los siete retratos están cargados. Si algún día se suma alguien y su foto
 * todavía no llegó, su ficha muestra las iniciales sobre fondo oscuro en
 * lugar de un hueco, así la grilla se mantiene prolija.
 */

export const director = {
  nombre: "Omar Perera",
  rol: "Director",
  instagram: "https://www.instagram.com/omarpereraph",
  especialidad: "Director de la escuela y fotógrafo profesional",
  imagen: "directorRetrato",

  /* La que abre su página y su ficha en /staff. Escrita una vez, a
     partir del CV que pasó el 09/09/2026: la ficha del equipo la toma
     de acá. */
  bio: "Fotógrafo profesional desde 1989, formado en el Centro Argentino Fotográfico. Fundó Foto Evolución en 1991 y la dirige desde entonces. Fotografió campañas para marcas como Natura Cosméticos y cubrió eventos internacionales como el lanzamiento mundial de Windows XP. Su obra fue reconocida en salones fotográficos nacionales e internacionales.",

  /* De su CV. Encabeza la página con el número de matrícula, que es lo
     que lo acredita como profesional. */
  matricula: "Fotógrafo Profesional- Mat. 5385-A.F.P.",

  /* Introducción de la página /director. No es la misma que la de la
     portada (ver `parrafosPortada`): acá el lector ya está en la
     página, así que no lleva ninguna invitación a entrar a ella.

     Dice "desde 1991" y no una duración a propósito. El encabezado de la
     página ya resuelve los años con `aniosTrayectoria()` ("hace 35 años,
     en Morón"), así que repetir la duración acá decía lo mismo dos
     veces en la misma pantalla; una fecha fija aporta el dato en otro
     registro. Además no envejece: antes decía "tres décadas y media"
     escrito a mano, que había que acordarse de revisar en 2031. */
  parrafos: [
    "Soy Omar Perera, director de Foto Evolución. Dediqué mi vida a la fotografía y a formar a quienes se acercan a ella, y desde 1991 enseño en esta escuela.",
    "Hoy trabajo junto a un equipo de profesionales que comparten la misma idea: que se aprende fotografía haciendo fotos, con acompañamiento cercano y devoluciones honestas.",
  ],

  /* Solo para la ficha de la portada (ver app/page.js). El último
     párrafo invita a entrar a /director, por eso no puede ser el mismo
     texto que ya usa esa página. */
  parrafosPortada: [
    "Desde 1991 capturando imágenes e inspirando a nuevas generaciones de fotógrafos.",
    "Hoy enseñando junto a un equipo de profesionales que comparten la misma idea: que se aprende fotografía haciendo fotos, con acompañamiento cercano y devoluciones honestas.",
    "Conocé la visión, experiencia y producciones más destacadas que respaldan nuestra formación académica.",
  ],

  /**
   * Tomado del CV que pasó Omar el 09/09/2026, filtrado a lo que le
   * interesa a un futuro alumno (no es el CV completo). El CV decía
   * "desde 1992" para la fundación de la escuela; Omar corrigió a 1991,
   * que es el mismo dato que ya usa `ENSENANDO_DESDE` en `content/site.js`.
   */
  trayectoria: [
    "Experto Nacional en Técnicas Fotográficas, Centro Argentino Fotográfico (1989).",
    "Fundador y director de Foto Evolución desde 1991.",
    "Formación con referentes del oficio, como José María Mellado.",
    "Fotógrafo publicitario y de moda: trabajó para Natura Cosméticos, cubrió el lanzamiento internacional de Windows XP y la visita a Metrogas del entonces Príncipe Carlos de Gales, hoy Rey Carlos III.",
    "Jurado en concursos fotográficos del Instituto Histórico de Morón, la Universidad Tecnológica Nacional y los Torneos Juveniles Bonaerenses.",
    "Reconocido internacionalmente en los 35Awards (Top 10 Buenos Aires, Top 35 Argentina, 2021-2026), con primeros puestos sostenidos en el certamen Fotógrafos Latinoamericanos entre 2016 y 2026.",
  ],

  /* Las dos primeras son las que asoman en las esquinas del retrato
     en la portada. Ver app/page.js. */
  obras: [
    "directorObra1",
    "directorObra2",
    "directorObra3",
    "directorObra4",
    "directorObra5",
    "directorObra6",
  ],
};

/**
 * Equipo. El orden del array es el que se ve en pantalla y lo define la
 * escuela, no un criterio alfabético ni de antigüedad: /staff los
 * recorre en este orden, numerados del #1 en adelante, y el primero es
 * el que aparece al entrar. Paula Olivieri va última mientras no
 * tengamos su Instagram: así la única ficha sin enlace queda al final.
 *
 * `imagen` es la clave en content/imagenes.js.
 * `instagram` es opcional: si falta, la ficha no muestra el enlace.
 * `bio` es opcional: si falta, la ficha no la muestra. Hoy la tienen los
 * siete, pero cinco son de relleno — ver el aviso de abajo.
 */
/**
 * PENDIENTE_CLIENTE — la bio de los cinco docentes.
 *
 * ⚠️ CINCO TIENEN TEXTO DE RELLENO, puesto solo para ver el diseño: el de
 * cada uno empieza con "Bio de prueba". Hay que sacarlo antes de
 * publicar, o reemplazarlo por las bios reales. Dos ya son reales: la de
 * Omar, cargada el 09/09 a partir de su CV, y la de Zaira, que venía
 * escrita en el diseño.
 *
 * La ficha ya está preparada: con solo agregar `bio: "..."` a una
 * persona, el texto aparece bajo su usuario de Instagram. No hay que
 * tocar ningún componente.
 *
 * Formato esperado: dos o tres oraciones, de 200 a 350 caracteres. Qué
 * fotografía, desde cuándo, y qué da en la escuela. Ejemplo de la
 * forma, no del contenido:
 *
 *   bio: "Fotógrafa de eventos sociales desde hace doce años. Trabajó
 *         en casamientos y producciones para marcas. En la escuela da
 *         las clases de retrato y de iluminación con flash."
 *
 * Importa para buscadores: /staff tiene hoy 351 palabras de contenido
 * propio, y 125 de ellas son los cinco textos de relleno. Sacarlos sin
 * reemplazo la deja en 226, que no alcanza para competir por "profesores
 * de fotografía en zona oeste". Con las cinco bios reales pasa a ser una
 * página con contenido propio de verdad.
 */
export const staff = [
  /* El orden y la especialidad de cada uno los definió la escuela: van
     numerados en el nombre de archivo de su foto. */
  {
    nombre: "Omar Perera",
    /* La misma que encabeza su página: vive en `director`, acá arriba. */
    bio: director.bio,
    instagram: "https://www.instagram.com/omarpereraph",
    especialidad: "Director y fotógrafo profesional",
    imagen: "staffOmarPerera",
    /* Tiene página propia con su trayectoria. */
    enlace: "/director",
  },
  {
    nombre: "Pablo Brusco",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Texto temporal para ver el diseño. Acá va la descripción real del docente cuando la escuela nos la pase.",
    instagram: "https://www.instagram.com/pablobruscofotografia",
    especialidad: "Profesor",
    imagen: "staffPabloBrusco",
  },
  {
    nombre: "Manuel Perera",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente: qué tipo de fotografía hace y qué da en la escuela.",
    instagram: "https://www.instagram.com/staker.ph",
    especialidad: "Fotógrafo profesional y administrador general",
    imagen: "staffManuelPerera",
  },
  {
    nombre: "Soledad Pucciarelli",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Texto temporal para ver el diseño, a reemplazar por la descripción real del docente.",
    instagram: "https://www.instagram.com/sole.pucciarelli",
    especialidad: "Fotógrafa de eventos sociales",
    imagen: "staffSoledadPucciarelli",
  },
  {
    nombre: "César Llull",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente cuando la escuela nos la pase.",
    instagram: "https://www.instagram.com/cesarllull",
    especialidad: "Especialista en iluminación",
    imagen: "staffCesarLlull",
  },
  {
    nombre: "Paula Olivieri",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Texto temporal para ver el diseño. Acá va la descripción real de la docente cuando la escuela nos la pase.",
    /* PENDIENTE_CLIENTE: falta su Instagram. Sin el dato, su ficha
       simplemente no muestra el enlace. */
    especialidad: "Experta en edición",
    imagen: "staffPaulaOlivieri",
  },
  {
    /* Hizo el diseño del sitio. El diseño la trae como séptima y con
       esta bio, que no es de relleno como las otras cinco: es la real.
       La escuela confirmó que va. */
    nombre: "Zaira Romero",
    bio:
      "Diseñadora gráfica (UBA), fotógrafa y community manager. Estudió marketing digital en Coderhouse, diseño UX/UI en Digit@lers y marketing de productos.",
    instagram: "https://www.instagram.com/zairaromero.ph/",
    especialidad: "Diseñadora Gráfica",
    imagen: "staffZairaRomero",
  },
];


/**
 * Mientras la trayectoria de Omar no esté confirmada, su página no tiene
 * esa sección. Los botones que llevan ahí usan esto para no prometer algo
 * que la página todavía no muestra: cuando se cargue la trayectoria, el
 * texto vuelve solo a "Conocé su trayectoria".
 */
const hayTrayectoria = director.trayectoria.length > 0;

export const ctaDirector = hayTrayectoria
  ? "Conocé su trayectoria"
  : "Conocé al director";

/**
 * Los tres reconocimientos que la portada muestra como círculos al
 * costado de la foto de Omar, cada uno con su globo de texto.
 *
 * El orden es el del diseño, de arriba hacia abajo. `icono` nombra uno
 * del set de components/ui/Iconos.js.
 */
export const premiosPortada = [
  {
    icono: "globo",
    titulo: "Coberturas de Nivel Internacional",
    texto:
      "Cobertura fotográfica de la llegada de Carlos III (Carlos de Gales) y el lanzamiento de Windows XP.",
  },
  {
    icono: "balanza",
    titulo: "Jurado en Concursos Fotográficos",
    texto:
      "Del Instituto Histórico de Morón, Torneos Juveniles Bonaerenses, Universidad Tecnológica.",
  },
  {
    icono: "trofeo",
    titulo: "+25 Premios Internacionales",
    texto:
      "Reconocimientos de primera línea en 35AWARDS, Fotógrafos Latinoamericanos y Salones de Arte Fotográfico.",
  },
];

/**
 * Las tres fotos de la composición del director en la portada: el
 * retrato grande y las dos que lo flanquean, cada una con el nombre de
 * quién es y el encuadre que el diseño les da.
 *
 * Las dos que flanquean viven en `director/portada/` y no junto a las
 * de /director, aunque sean la misma foto: **el diseño las recorta
 * distinto en cada página**. Acá entran en un marco vertical —560×680 y
 * 560×767— y en /director en uno apaisado. Con un solo archivo, el que
 * sirviera para una quedaba mal encuadrado en la otra.
 */
export const fotosDirectorPortada = {
  retrato: {
    src: "/images/director/omar-portada.jpg",
    alt: "Omar Perera, director de Foto Evolución, con su cámara",
  },
  arriba: {
    src: "/images/director/portada/principe-carlos.jpg",
    alt: "Fotografía de prensa del Príncipe Carlos, 1999",
    nombre: "Príncipe Carlos",
    encuadre: "40% 22%",
  },
  abajo: {
    src: "/images/director/portada/cristian-castro.jpg",
    alt: "Fotografía de un recital de Cristian Castro, 2023",
    nombre: "Cristian Castro",
    encuadre: "55% 58%",
  },
};
