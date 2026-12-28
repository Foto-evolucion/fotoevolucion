/**
 * Registro de imágenes del sitio.
 *
 * Cada entrada declara dónde va la foto, qué proporción necesita y su
 * texto alternativo. Los componentes nunca escriben una ruta a mano:
 * piden una clave de acá.
 *
 * Mientras `archivo` sea null, se dibuja un placeholder marcado con el
 * nombre de la clave, para que en pantalla se vea exactamente qué falta.
 * Reemplazar una imagen = dejar el archivo en /public/images y poner su
 * nombre acá. No se toca ningún componente.
 *
 * Las imágenes viven en subcarpetas de /public/images, una por área del
 * sitio, para que sea fácil encontrarlas y reemplazarlas:
 *
 *   landing/    hero de la Home
 *   cursos/     formaciones y mini galerías de cada curso
 *   instituto/  el estudio y una clase
 *   director/   retratos y obras premiadas de Omar Perera
 *               portada/ lleva los recortes propios de la Home
 *   staff/      retratos del equipo docente
 *   galeria/    trabajos de alumnos
 *   workshops/  talleres cortos
 *
 * Las 40 imágenes de los bocetos no se migraron: eran generadas por IA
 * en un bucket temporal de la herramienta de prototipado y ninguna
 * mostraba a Foto Evolución.
 */

import { OBRAS_PREMIADAS } from "./director";
import { borrosas } from "./galeria-borrosas";

const IMG = "/images";

export const imagenes = {
  /* ---------- Formaciones ----------
     Respaldo, sin uso hoy: las tarjetas de curso muestran un carrusel con
     los trabajos de cada cursada. Estas claves solo entran en juego si un
     curso se quedara sin fotos de galería, así que no hace falta pedirlas
     y quedan fuera del inventario. */
  cursoInicial: {
    carpeta: "cursos",
    archivo: null,
    ancho: 1200,
    alto: 1500,
    alt: "Alumna del Curso Inicial ajustando la cámara durante una práctica",
    nota: "Vertical 4:5.",
  },
  cursoProfesional: {
    carpeta: "cursos",
    archivo: null,
    ancho: 1200,
    alto: 1500,
    alt: "Práctica de iluminación de estudio en el Curso Profesional",
    nota: "Vertical 4:5.",
  },
  carrera: {
    /* El collage que la escuela armó con trabajos de los dos niveles.
       Estaba cargado pero la página lo pedía por su ruta, salteándose
       este registro, así que acá figuraba como pendiente. */
    carpeta: "cursos/carrera",
    archivo: "collage.jpg",
    ancho: 1000,
    alto: 1000,
    alt: "Collage de trabajos de los alumnos de la Carrera de Fotografía",
    nota: "Cuadrada. Encabeza la tarjeta de la Carrera en /cursos.",
  },

  // ---------- Director ----------
  directorRetrato: {
    /* La que usa el diseño para encabezar /director, sacada de la
       maqueta. Antes acá se repetía el retrato del equipo. */
    carpeta: "director",
    archivo: "omar-perera.jpg",
    ancho: 760,
    alto: 760,
    /* Mismo patron que el resto del equipo: "Nombre, Rol". Si cambia la
       especialidad de Omar en content/personas.js, hay que tocar esto
       tambien. Ya no es la misma foto que la del equipo: desde el
       26/12/2026 esta tiene la suya, la del diseno. */
    alt: "Omar Perera, Director y fotógrafo profesional",
    nota: "Retrato del director, en /director y en la Home.",
  },
  // ---------- Instituto ----------
  institutoEstudio: {
    carpeta: "instituto",
    archivo: null,
    ancho: 2400,
    alto: 1350,
    alt: "Interior del estudio de Foto Evolución",
    nota: "Apaisada grande, encabeza la página Instituto.",
  },
  institutoClase: {
    carpeta: "instituto",
    archivo: null,
    ancho: 1600,
    alto: 1200,
    alt: "Alumnos trabajando durante una clase",
    nota: "Apaisada. Va al lado de \"Aprender haciendo\", en /instituto.",
  },
  institutoCertificacion: {
    carpeta: "instituto",
    archivo: "certificacion.jpg",
    ancho: 1536,
    alto: 1024,
    alt: "Dos egresados de la carrera con su diploma, junto a Omar Perera y Pablo Brusco",
    nota: 'Apaisada 3:2. Tarjeta "01 Certificación" de /instituto.',
  },

  /* ---------- Workshops ----------
     Las tres las pasó la escuela y son fotos de referencia del tema de
     cada taller, no de una clase suya. Apaisadas 5:4. */
  workshopEdicion: {
    carpeta: "workshops",
    archivo: "01-edicion.jpg",
    ancho: 1600,
    alto: 1280,
    alt: "Un edificio antiguo partido al medio: a la izquierda el cielo editado con nubes naranjas, a la derecha la toma original",
  },
  workshopMovil: {
    carpeta: "workshops",
    archivo: "02-fotografia-movil.jpg",
    ancho: 1600,
    alto: 1280,
    alt: "Unas manos sostienen un celular que encuadra a una modelo en un estudio montado con luces y fondo blanco",
  },
  workshopEmprendedores: {
    carpeta: "workshops",
    archivo: "03-emprendedores.jpg",
    ancho: 1600,
    alto: 1280,
    alt: "Dos personas fotografían productos en un estudio: una con réflex sobre pastelería, otra con el celular sobre cosmética",
  },
};

/* ---------- Fondos de la rueda de beneficios ----------
   Una por beneficio. Se ven detrás de la rueda de la portada, en blanco
   y negro y al 15% de opacidad, y se cruzan con un fundido a medida que
   la rueda gira. A esa opacidad lo que importa es la silueta, no el
   detalle, así que no hacen falta más grandes.

   Vienen del diseño de diciembre de 2026: las eligió la diseñadora. La
   clave la nombra cada beneficio en content/beneficios.js.

   Ojo: estas claves se ven en dos lados. Acá, de fondo de la rueda, en
   blanco y negro y muy tenues; y enteras, a tamaño normal, en las
   tarjetas de "Todo lo que necesitás, incluido" de /instituto.

   ⚠️ PENDIENTE_CLIENTE — en esas tarjetas son bocetos. A tamaño completo
   se ve que son fotos de archivo y no de la escuela. El cliente dijo el
   20/12/2026 que va a pasar las reales. De fondo de la rueda están bien:
   las eligió la diseñadora y a esa opacidad solo se ve la silueta.
   La de certificación ya se reemplazó: tiene foto propia, más abajo. */
const FONDOS_BENEFICIOS = [
  ["beneficioCertificacion", "certificacion.jpg", 1344, 896],
  ["beneficioEstudio", "estudio.jpg", 1600, 1280],
  ["beneficioPrestamo", "prestamo.jpg", 1600, 1066],
  ["beneficioApuntes", "apuntes.jpg", 1600, 1066],
  ["beneficioAcompanamiento", "acompanamiento.jpg", 1600, 1066],
];

for (const [clave, archivo, ancho, alto] of FONDOS_BENEFICIOS) {
  imagenes[clave] = {
    carpeta: "beneficios",
    archivo,
    ancho,
    alto,
    /* Decorativas: el beneficio ya está escrito al lado, en texto. */
    alt: "",
    nota: "Fondo de la rueda de beneficios. Se ve en blanco y negro y muy tenue.",
  };
}

/**
 * Las tres fotos de hero que tiene la escuela.
 *
 * El diseño de diciembre de 2026 muestra una sola y quieta: la segunda,
 * el tríptico de retratos. Antes rotaban las tres con un fundido, y eso
 * ya no está. Las otras dos quedan cargadas porque son fotos propias y
 * cambiar cuál se ve es editar una línea en HeroHome.
 *
 * Todas comparten la proporción apaisada. La que esté en uso es el LCP
 * de la portada, así que se carga con prioridad.
 */
const heroHome = [
  {
    clave: "heroHome1",
    archivo: "herohome1.jpg",
    ancho: 2400,
    alto: 1350,
    alt: "Alumnos de Foto Evolución durante una clase práctica",
  },
  {
    clave: "heroHome2",
    archivo: "herohome2.jpg",
    ancho: 2400,
    alto: 1350,
    alt: "Práctica de iluminación en el estudio de la escuela",
  },
  {
    clave: "heroHome3",
    archivo: "herohome3.jpg",
    ancho: 2400,
    alto: 1350,
    alt: "Salida fotográfica grupal",
  },
];

for (const item of heroHome) {
  imagenes[item.clave] = {
    carpeta: "landing",
    archivo: item.archivo,
    ancho: item.ancho,
    alto: item.alto,
    alt: item.alt,
    nota: "Hero de la Home. Apaisada 16:9, con aire a la izquierda para el titular.",
  };
}

/**
 * Retratos del equipo. Las claves salen de content/personas.js.
 *
 * El marco es CUADRADO y no vertical 3:4 como estaba pensado. Las fotos
 * que mandó la escuela vienen en proporciones muy dispares —dos
 * cuadradas, tres apaisadas y una vertical— y forzarlas a 3:4 recortaba
 * hasta el 55% del ancho en las apaisadas, con riesgo de cortar caras.
 * En cuadrado el recorte máximo baja a un tercio y las dos que ya son
 * cuadradas entran enteras.
 *
 * `encuadre` ajusta qué parte de la foto se conserva al recortar, para
 * las que quedan descentradas. Acepta cualquier valor de object-position;
 * por defecto va al centro.
 */
/**
 * Los retratos de personalidades que hizo Omar, en /director.
 *
 * Dos ya estaban cargadas: el Príncipe Carlos y Cristian Castro, que
 * además asoman en la portada. Las otras tres las tiene que pasar la
 * escuela.
 */
const retratosPersonalidades = {
  directorRetratoPatriciaSosa: {
    archivo: "patricia-sosa.jpg",
    ancho: 693,
    alto: 900,
    alt: "Retrato de la cantante Patricia Sosa, 2000",
  },
  directorRetratoCristianCastro: {
    archivo: "cristian-castro.jpg",
    ancho: 800,
    alto: 534,
    alt: "Cristian Castro durante su recital en La Esfinge, 2023",
  },
  directorRetratoPrincipeCarlos: {
    archivo: "principe-carlos.jpg",
    ancho: 659,
    alto: 800,
    alt: "El entonces príncipe Carlos de Gales llegando a Metrogas, 1999",
  },
  directorRetratoRobertoPiazza: {
    archivo: "roberto-piazza.jpg",
    ancho: 800,
    alto: 555,
    alt: "Roberto Piazza en el lanzamiento de Windows XP, 2001",
  },
  directorRetratoSebastianDopazo: {
    archivo: "sebastian-dopazo.jpg",
    ancho: 595,
    alto: 800,
    alt: "El modelo Sebastián Dopazo en la campaña de Hoky's calzados, 2000",
  },
};

for (const [clave, datos] of Object.entries(retratosPersonalidades)) {
  imagenes[clave] = {
    carpeta: "director",
    archivo: datos.archivo,
    ancho: datos.ancho ?? 1000,
    alto: datos.alto ?? 1000,
    alt: datos.alt,
    nota: "Retrato de personalidad, en /director. Cuadrada.",
  };
}

/**
 * Las treinta y cinco obras premiadas, una por cada distinción.
 *
 * Son todas de la escuela y ninguna llegó todavía. El texto de cada
 * premio —qué ganó, en qué concurso y cuándo— sí está, en
 * content/director.js: la lista se lee completa aunque las fotos
 * falten, y cada hueco queda marcado con lo que tiene que ir.
 */
/* Las 35, con su medida: vienen de la maqueta y cada una tiene su
   forma. El pie de cada una —qué ganó, en qué concurso y cuándo— sale de
   content/director.js, así que el texto alternativo no lo repite. */
const OBRAS = [
  ["01", 520, 386],
  ["02", 520, 368],
  ["03", 368, 520],
  ["04", 520, 372],
  ["05", 520, 372],
  ["06", 303, 520],
  ["07", 406, 520],
  ["08", 393, 520],
  ["09", 402, 520],
  ["10", 334, 520],
  ["11", 520, 400],
  ["12", 520, 400],
  ["13", 334, 520],
  ["14", 334, 520],
  ["15", 520, 392],
  ["16", 520, 420],
  ["17", 520, 420],
  ["18", 520, 394],
  ["19", 520, 420],
  ["20", 520, 420],
  ["21", 520, 418],
  ["22", 520, 418],
  ["23", 520, 395],
  ["24", 520, 418],
  ["25", 520, 393],
  ["26", 520, 384],
  ["27", 520, 418],
  ["28", 520, 418],
  ["29", 520, 418],
  ["30", 520, 418],
  ["31", 520, 418],
  ["32", 520, 414],
  ["33", 377, 520],
  ["34", 520, 335],
  ["35", 520, 335],
];

if (OBRAS.length !== OBRAS_PREMIADAS) {
  throw new Error(
    `Hay ${OBRAS.length} obras premiadas cargadas y content/director.js espera ${OBRAS_PREMIADAS}`
  );
}

for (const [n, ancho, alto] of OBRAS) {
  imagenes["directorObraPremiada" + n] = {
    carpeta: "director/premios",
    archivo: n + ".jpg",
    ancho,
    alto,
    alt: "Obra premiada de Omar Perera",
    nota: "Obra premiada " + n + " de " + OBRAS_PREMIADAS + ", en /director.",
  };
}

const staffRetratos = {
  /* Vienen recortadas en cuadrado, así que no hace falta encuadre: la
     cara ya está donde tiene que estar. El número del archivo es el
     orden en que van en /staff. Las seis primeras las mandó la escuela
     a 1000 px; la séptima la pasó la diseñadora a 928. */
  staffOmarPerera: { archivo: "01-omar-perera.jpg", ancho: 1000, alto: 1000 },
  staffPabloBrusco: { archivo: "02-pablo-brusco.jpg", ancho: 1000, alto: 1000 },
  staffManuelPerera: {
    archivo: "03-manuel-perera.jpg",
    ancho: 1000,
    alto: 1000,
  },
  staffSoledadPucciarelli: {
    archivo: "04-soledad-pucciarelli.jpg",
    ancho: 1000,
    alto: 1000,
  },
  staffCesarLlull: { archivo: "05-cesar-llull.jpg", ancho: 1000, alto: 1000 },
  staffPaulaOlivieri: {
    archivo: "06-paula-olivieri.jpg",
    ancho: 1000,
    alto: 1000,
  },
  staffZairaRomero: {
    archivo: "07-zaira-romero.jpg",
    ancho: 928,
    alto: 928,
  },
};

const staffClaves = Object.keys(staffRetratos);

for (const [clave, datos] of Object.entries(staffRetratos)) {
  imagenes[clave] = {
    carpeta: "staff",
    archivo: datos.archivo,
    encuadre: datos.encuadre ?? null,
    /* Dimensiones reales del archivo. El marco cuadrado lo impone el CSS
       y recorta con object-fit, así que no hace falta que las fotos
       vengan ya cuadradas. */
    ancho: datos.ancho ?? 1000,
    alto: datos.alto ?? 1000,
    alt: "Integrante del equipo de Foto Evolución",
    nota: "Retrato del equipo. Cuadrada 1:1.",
  };
}

/**
 * Mini galería de cada curso: trabajos ligados a lo que se practica en
 * ese nivel. Viene del bloque "Aprender haciendo" del boceto.
 *
 * Cada curso guarda sus fotos en su propia subcarpeta, y la grilla se
 * arma según lo que haya: si todas comparten proporción sale una grilla
 * pareja, y si hay mezcla se usa el mosaico alternado del boceto.
 */
const miniGalerias = {
  /* Las diez del Inicial son las del diseño, en su orden y con sus
     rótulos. Las pasó la escuela el 20/12/2026 a tamaño original, cada
     una con la forma que tenía: hay apaisadas, verticales y una
     panorámica de 5736 px.

     Van dos veces. En la carpeta del curso, ya recortadas a 4:5 al
     centro, que es el encuadre del diseño; y enteras en
     `originales/`, que es lo que muestra el visor al ampliar. Recortar
     al vuelo se veía mal: en las apaisadas el 4:5 descarta más de la
     mitad del ancho, así que de la versión chica que sirve el navegador
     quedaban pocos píxeles útiles y la miniatura salía pixelada.

     El recorte al centro es el del diseño: medido contra las versiones
     que recortó la diseñadora, coincide en ocho de las diez, y en las
     otras dos la diferencia es de unos pocos píxeles.

     El diseño rotula la octava "Nivel de cámara 3". El 3 parece quedado
     del nombre del archivo, y el que mandó la escuela no lo trae, así
     que va sin él. */
  inicial: [
    {
      archivo: "01-composicion.jpg",
      titulo: "Composición",
      ancho: 985,
      alto: 1231,
      original: { carpeta: "cursos/inicial/originales", archivo: "01-composicion.jpg", ancho: 1844, alto: 1231 },
      descripcion:
        "Una mano de madera articulada sostiene una manzana atravesada por clavos, sobre cubos de piedra y fondo negro",
    },
    {
      archivo: "02-fotografia-conceptual.jpg",
      titulo: "Fotografía conceptual",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/inicial/originales", archivo: "02-fotografia-conceptual.jpg", ancho: 1611, alto: 2048 },
      descripcion:
        "Un joven con los ojos tapados por una venda blanca mira la pantalla de su celular en la oscuridad",
    },
    {
      archivo: "03-manejo-de-camara.jpg",
      titulo: "Manejo de cámara",
      ancho: 851,
      alto: 1064,
      original: { carpeta: "cursos/inicial/originales", archivo: "03-manejo-de-camara.jpg", ancho: 852, alto: 1064 },
      descripcion:
        "Un grupo de alumnos apunta sus cámaras a la vez hacia quien los fotografía",
    },
    {
      archivo: "04-desenfoque.jpg",
      titulo: "Desenfoque",
      ancho: 1071,
      alto: 1339,
      original: { carpeta: "cursos/inicial/originales", archivo: "04-desenfoque.jpg", ancho: 1680, alto: 1339 },
      descripcion:
        "Una mano sostiene un as de espadas en foco, con el rostro de una mujer desenfocado detrás",
    },
    {
      archivo: "05-planos.jpg",
      titulo: "Planos",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/inicial/originales", archivo: "05-planos.jpg", ancho: 1589, alto: 1986 },
      descripcion:
        "Retrato de medio cuerpo de una mujer de pie sobre fondo gris de estudio",
    },
    {
      archivo: "06-foto-producto.jpg",
      titulo: "Foto producto",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/inicial/originales", archivo: "06-foto-producto.jpg", ancho: 1260, alto: 1600 },
      descripcion:
        "Botella de vodka iluminada sobre fondo blanco, con su reflejo en la base",
    },
    {
      archivo: "07-salida-fotografica.jpg",
      titulo: "Salida fotográfica",
      ancho: 1024,
      alto: 1280,
      original: { carpeta: "cursos/inicial/originales", archivo: "07-salida-fotografica.jpg", ancho: 1920, alto: 1280 },
      descripcion:
        "Alumnos fotografiando de noche en la calle; una de ellas sonríe a cámara",
    },
    {
      archivo: "08-nivel-de-camara.jpg",
      titulo: "Nivel de cámara",
      ancho: 1071,
      alto: 1339,
      original: { carpeta: "cursos/inicial/originales", archivo: "08-nivel-de-camara.jpg", ancho: 2006, alto: 1339 },
      descripcion:
        "Vista desde arriba de una mujer con capa roja tendida en el piso, rodeada de hojas secas",
    },
    {
      archivo: "09-iluminacion.jpg",
      titulo: "Iluminación",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/inicial/originales", archivo: "09-iluminacion.jpg", ancho: 5736, alto: 3111 },
      descripcion:
        "Retrato en blanco y negro de un hombre al volante, rodeado de personas que le gritan",
    },
    {
      archivo: "10-produccion-tematica.jpg",
      titulo: "Producción temática",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/inicial/originales", archivo: "10-produccion-tematica.jpg", ancho: 1522, alto: 1902 },
      descripcion:
        "Una mujer caracterizada como Harley Quinn, con el pelo teñido de dos colores",
    },
  ],
  /* Las diez del Profesional son las del diseño, en su orden y con sus
     rótulos. Reemplazan a seis de relleno que venían del sitio viejo.

     Van dos veces, igual que las del Inicial. En la carpeta del curso,
     recortadas a 4:5, que es el encuadre del diseño; y enteras en
     `originales/`, que es lo que muestra el visor al ampliar.

     Hasta el 28/12/2026 estaban solo una vez y a 600×750, que es como
     las guardó la maqueta: alcanzaba para la miniatura y se quedaba
     corta al ampliar. Ese día la escuela pasó las diez a tamaño
     original y se rehicieron las dos versiones desde ahí.

     El recorte no es al centro. El del diseño tampoco lo es: en cuatro
     de las diez está corrido, y en las apaisadas bastante. Se buscó el
     encuadre de cada una comparando contra la miniatura que ya estaba
     aprobada, y ocho dan más del 97% de parecido. Las otras dos —la
     botella y «Destaque tonal»— se quedan en 84% y 77%, y no por el
     método: la miniatura aprobada muestra más campo del que tiene la
     foto original que mandaron, así que ningún recorte la reproduce.
     Esas dos quedan con un poco más de acercamiento que antes. */
  profesional: [
    {
      archivo: "01-retrato-expresivo.jpg",
      titulo: "Retrato expresivo",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/profesional/originales", archivo: "01-retrato-expresivo.jpg", ancho: 1678, alto: 2048 },
      descripcion:
        "Retrato en blanco y negro de un hombre mayor con sombrero y anteojos, con los puños apoyados en la cara",
    },
    {
      archivo: "02-book.jpg",
      titulo: "Book",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/profesional/originales", archivo: "02-book.jpg", ancho: 1501, alto: 1875 },
      descripcion:
        "Una mujer de pelo azul sentada de costado en un sillón verde",
    },
    {
      archivo: "03-retrato-beauty.jpg",
      titulo: "Retrato beauty",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/profesional/originales", archivo: "03-retrato-beauty.jpg", ancho: 2920, alto: 2920 },
      descripcion:
        "Primer plano de una mujer con una corona de rosas rojas y un velo del mismo color",
    },
    {
      archivo: "04-direccion-de-modelo.jpg",
      titulo: "Dirección de modelo",
      ancho: 1161,
      alto: 1451,
      original: { carpeta: "cursos/profesional/originales", archivo: "04-direccion-de-modelo.jpg", ancho: 2048, alto: 1453 },
      descripcion:
        "Cuatro tomas de la misma modelo de cuerpo entero sobre fondo blanco, en distintas poses",
    },
    {
      archivo: "05-fotografia-publicitaria.jpg",
      titulo: "Fotografía publicitaria",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/profesional/originales", archivo: "05-fotografia-publicitaria.jpg", ancho: 1339, alto: 2006 },
      descripcion:
        "Una botella de vino tinto iluminada sobre fondo oscuro",
    },
    {
      archivo: "06-dominio-de-la-luz.jpg",
      titulo: "Dominio de la luz",
      ancho: 859,
      alto: 1074,
      original: { carpeta: "cursos/profesional/originales", archivo: "06-dominio-de-la-luz.jpg", ancho: 1080, alto: 1080 },
      descripcion:
        "Torso de un boxeador iluminado de costado sobre fondo negro",
    },
    {
      archivo: "07-edicion.jpg",
      titulo: "Edición",
      ancho: 860,
      alto: 1075,
      original: { carpeta: "cursos/profesional/originales", archivo: "07-edicion.jpg", ancho: 864, alto: 1080 },
      descripcion:
        "La misma foto de un hombre caracterizado, partida al medio: a un lado el antes y al otro el después del retoque",
    },
    {
      archivo: "08-fotografia-infantil.jpg",
      titulo: "Fotografía infantil",
      ancho: 1021,
      alto: 1276,
      original: { carpeta: "cursos/profesional/originales", archivo: "08-fotografia-infantil.jpg", ancho: 1926, alto: 1284 },
      descripcion:
        "Una beba dormida con vincha, apoyada sobre sus manos, sobre fondo rosa",
    },
    {
      archivo: "09-destaque-tonal.jpg",
      titulo: "Destaque tonal",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/profesional/originales", archivo: "09-destaque-tonal.jpg", ancho: 2048, alto: 2048 },
      descripcion:
        "Un hombre con los ojos vendados sostiene una manzana roja, lo único con color de la escena",
    },
    {
      archivo: "10-fotografia-gastronomica.jpg",
      titulo: "Fotografía gastronómica",
      ancho: 1200,
      alto: 1500,
      original: { carpeta: "cursos/profesional/originales", archivo: "10-fotografia-gastronomica.jpg", ancho: 1456, alto: 2048 },
      descripcion:
        "Una porción de torta de chocolate en capas, servida en un plato",
    },
  ],
};

/**
 * Las cuatro fotos que encabezan cada curso.
 *
 * Son las del diseño, sacadas de la maqueta, y **no son las mismas que
 * las de la galería de abajo**: la diseñadora eligió cuatro aparte para
 * el carrusel del encabezado. Las mismas cuatro salen en la tarjeta del
 * curso en /cursos y en el encabezado de su ficha.
 *
 * Vienen a 900×900, que es como las guardó la maqueta. El marco las
 * muestra a 414 px, así que en una pantalla de densidad doble pide 828:
 * alcanzan, pero sin margen. Si la escuela las tiene más grandes,
 * conviene reemplazarlas.
 */
const encabezados = {
  inicial: [
    {
      archivo: "01-produccion-de-retrato.jpg",
      alt:
        "Un docente vierte un líquido verde en una copa mientras varios alumnos lo fotografían",
    },
    {
      archivo: "02-clase-en-el-estudio.jpg",
      alt:
        "Unas manos sostienen una maceta con una margarita blanca, en blanco y negro salvo la flor",
    },
    {
      archivo: "03-trabajo-de-alumnos.jpg",
      alt:
        "Una mujer con sombrero y campera de cuero, con un arma apoyada sobre un baúl abierto",
    },
    {
      archivo: "04-alumnos-fotografiando.jpg",
      alt:
        "Un frasco de perfume iluminado sobre una escalinata con columnas",
    },
  ],
  profesional: [
    {
      archivo: "01-retrato.jpg",
      alt:
        "Retrato de un hombre mayor que sostiene entre las manos una pintura de un sol",
    },
    {
      archivo: "02-trabajo-de-alumnos.jpg",
      alt:
        "Un chico sentado en una silla de madera, con una cámara en las manos",
    },
    {
      archivo: "03-fotografia-de-estudio.jpg",
      alt:
        "Una figura encapuchada en la oscuridad, con una esfera de luz entre las manos",
    },
    {
      archivo: "04-produccion.jpg",
      alt:
        "Un labial rojo abierto, iluminado sobre fondo negro",
    },
  ],
};

export const clavesEncabezado = {};

for (const [curso, fotos] of Object.entries(encabezados)) {
  const nombreCurso = curso === "inicial" ? "Inicial" : "Profesional";
  clavesEncabezado[curso] = fotos.map((foto, indice) => {
    const clave = `encabezado-${curso}-${indice + 1}`;
    imagenes[clave] = {
      carpeta: `cursos/${curso}/encabezado`,
      archivo: foto.archivo,
      ancho: 900,
      alto: 900,
      alt: foto.alt,
      nota: `Encabezado del Curso ${nombreCurso}.`,
    };
    return clave;
  });
}

/* Se registran con clave propia para que Figura las resuelva. */
export const clavesMiniGaleria = {};

for (const [curso, fotos] of Object.entries(miniGalerias)) {
  const nombreCurso = curso === "inicial" ? "Inicial" : "Profesional";
  clavesMiniGaleria[curso] = fotos.map((foto, indice) => {
    const clave = `mini-${curso}-${indice + 1}`;
    imagenes[clave] = {
      carpeta: `cursos/${curso}`,
      archivo: foto.archivo,
      ancho: foto.ancho,
      alto: foto.alto,
      /* El original entero, para el visor, en las que se guardan dos
         veces. Las que no lo tienen se amplían con su propio archivo. */
      original: foto.original,
      /* Cada foto describe lo suyo y nada mas. Antes esto era una
         plantilla y las seis de cada curso salian con el mismo texto:
         para un lector de pantalla eran la misma foto repetida seis
         veces, y desde que se amplian, el pie del visor tampoco cambiaba
         al pasar de una a otra.

         Sin cierre del tipo "trabajo de alumnos del Curso Inicial": la
         seccion ya dice de que curso son y quien las hizo, asi que
         repetirlo en cada foto solo alarga lo que el lector de pantalla
         tiene que decir antes de llegar a lo que se ve. */
      /* El titulo va al pie de la vista ampliada; el alt describe lo
         que se ve y solo lo oye quien no ve la foto. Si los dos
         dijeran lo mismo, un lector de pantalla leeria la descripcion
         dos veces: una por la imagen y otra por el pie. */
      titulo: foto.titulo,
      alt: foto.alt ?? foto.descripcion,
      nota: `Mini galería del Curso ${nombreCurso}.`,
    };
    return clave;
  });
}

/**
 * Las fotos del abanico "Aprender haciendo" de /carrera.
 *
 * Son las veinte de los dos cursos, las diez del Inicial y después las
 * diez del Profesional, en ese orden: así lo arma el diseño. Las
 * tarjetas de cada año usan las del encabezado de su curso, también
 * como el diseño.
 *
 * Acá vivía un reparto que guardaba dos fotos de cada curso para la
 * carrera y alternaba una y otra. Hacía falta cuando de cada curso
 * había seis; con las veinte del diseño cargadas, sobra.
 */
export const fotosCarrera = [
  ...clavesMiniGaleria.inicial,
  ...clavesMiniGaleria.profesional,
];


/**
 * Galería de trabajos de alumnos.
 *
 * El nombre de cada archivo describe la temática, así que sirve también
 * como texto alternativo y como pie en la vista ampliada.
 *
 * `autor` es obligatorio para los trabajos del Curso Profesional: sus
 * Términos y Condiciones ceden los derechos de publicación "siempre
 * mencionando la autoría".
 */
/*
  Las veinticuatro del diseño, en el orden en que las pone el mosaico:
  tres filas por bloque —tres fotos, tres fotos y dos más altas— y tres
  bloques. El orden importa, porque cada celda tiene su proporción y la
  escuela eligió qué foto va en cuál: las cuadradas caen en las celdas
  cuadradas y las panorámicas en las anchas de la tercera fila.

  Ya no hay ninguna `oculta`: antes había trece y se mostraban doce,
  para que la grilla de entonces cerrara pareja. Esta cierra en 24
  exactas, que son tres bloques completos.
*/
const galeriaCompleta = [
  { archivo: "01-pintado-con-luz.jpg", titulo: "Pintado con luz", ancho: 2048, alto: 1350 },
  { archivo: "02-fotografia-nocturna.jpg", titulo: "Fotografía nocturna", ancho: 1080, alto: 1080 },
  { archivo: "03-salida-nocturna.jpg", titulo: "Salida nocturna", ancho: 1920, alto: 1280 },
  { archivo: "04-retroproyeccion.jpg", titulo: "Retroproyección", ancho: 2006, alto: 1339 },
  { archivo: "05-backstage-retroproyeccion.jpg", titulo: "Backstage de retroproyección", ancho: 2600, alto: 1942 },
  { archivo: "06-congelado-deportivo.jpg", titulo: "Congelado deportivo", ancho: 1080, alto: 1080 },
  { archivo: "07-ensayo-fotografico.jpg", titulo: "Ensayo fotográfico", ancho: 2064, alto: 1080 },
  { archivo: "08-composicion.jpg", titulo: "Composición", ancho: 1639, alto: 1080 },
  { archivo: "09-edicion.jpg", titulo: "Edición", ancho: 1715, alto: 1139 },
  { archivo: "10-retrato.jpg", titulo: "Retrato", ancho: 1080, alto: 1350 },
  { archivo: "11-macro.jpg", titulo: "Macro", ancho: 2600, alto: 1733 },
  { archivo: "12-produccion-tematica.jpg", titulo: "Producción temática", ancho: 1551, alto: 1034 },
  { archivo: "13-expresividad.jpg", titulo: "Expresividad", ancho: 2600, alto: 1729 },
  { archivo: "14-book.jpg", titulo: "Book", ancho: 2600, alto: 3250 },
  { archivo: "15-beauty.jpg", titulo: "Beauty", ancho: 2600, alto: 1194 },
  { archivo: "16-direccion-de-modelo.jpg", titulo: "Dirección de modelo", ancho: 2048, alto: 1365 },
  { archivo: "17-alteracion-de-la-escala.jpg", titulo: "Alteración de la escala", ancho: 2244, alto: 1606 },
  { archivo: "18-contraluz-de-objetos.jpg", titulo: "Contraluz de objetos", ancho: 2600, alto: 2600 },
  { archivo: "19-desenfoque.jpg", titulo: "Desenfoque", ancho: 1538, alto: 1026 },
  { archivo: "20-sentimientos.jpg", titulo: "Sentimientos", ancho: 1715, alto: 1139 },
  { archivo: "21-high-key.jpg", titulo: "High key", ancho: 1585, alto: 1080 },
  { archivo: "22-fotografia-infantil.jpg", titulo: "Fotografía infantil", ancho: 1614, alto: 1872 },
  { archivo: "23-tecnicas-fotograficas.jpg", titulo: "Técnicas fotográficas", ancho: 2600, alto: 1234 },
  { archivo: "24-iluminacion.jpg", titulo: "Iluminación", ancho: 1764, alto: 1176 },
].map((foto, indice) => ({ ...foto, clave: `galeria-${indice + 1}`, autor: "" }));

/* Se registran todas para que Figura pueda resolverlas por clave.

   `borrosa` es la miniatura de doce píxeles que el mosaico pinta
   mientras baja la foto. Sale de content/galeria-borrosas.js, que
   genera `npm run borrosas`. */
for (const item of galeriaCompleta) {
  imagenes[item.clave] = {
    carpeta: "galeria",
    archivo: item.archivo,
    borrosa: borrosas[item.archivo],
    ancho: item.ancho,
    alto: item.alto,
    titulo: item.titulo,
    autor: item.autor,
    alt: `${item.titulo} — trabajo de alumnos de Foto Evolución`,
    nota: "Trabajo de alumno. Requiere permiso y nombre de autor.",
  };
}

export const galeria = galeriaCompleta;

/**
 * Devuelve la entrada lista para usar. Si todavía no hay archivo,
 * marca `pendiente` para que el componente dibuje el placeholder.
 */
export function imagen(clave) {
  const entrada = imagenes[clave];

  if (!entrada) {
    throw new Error(`No existe la imagen "${clave}" en content/imagenes.js`);
  }

  const src = entrada.archivo
    ? `${IMG}/${entrada.carpeta}/${entrada.archivo}`
    : null;

  /* Algunas fotos se guardan dos veces: `archivo` es la que se ve en la
     página, ya recortada a la forma que pide el diseño, y `original` la
     entera, que solo aparece al ampliar.

     Son dos archivos y no uno recortado al vuelo porque el recorte tira
     parte del ancho —hasta más de la mitad en las apaisadas—, y si el
     navegador descarga la foto entera para mostrar un pedazo, de ese
     pedazo le quedan muy pocos píxeles y la miniatura se ve pixelada.

     `ampliada` es lo que usa el visor. Las que tienen un solo archivo
     se amplían con ese, así quien lo consume no distingue. */
  const grande = entrada.original;

  return {
    ...entrada,
    clave,
    src,
    pendiente: !entrada.archivo,
    ampliada: src
      ? {
          src: grande
            ? `${IMG}/${grande.carpeta ?? entrada.carpeta}/${grande.archivo}`
            : src,
          ancho: grande?.ancho ?? entrada.ancho,
          alto: grande?.alto ?? entrada.alto,
        }
      : null,
  };
}
