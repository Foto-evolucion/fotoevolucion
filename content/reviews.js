import { site } from "./site";

/**
 * Reseñas de Google.
 *
 * Transcritas literalmente desde la ficha de Google Business: no se
 * corrige ortografía, no se acortan y se conservan los emojis y los
 * saltos de línea tal como los escribió cada persona. Editarlas sería
 * falsificar un testimonio.
 *
 * Se eligió transcribir en vez de consumir la Places API porque esta
 * devuelve como máximo cinco reseñas, no permite elegir cuáles, requiere
 * una key facturable y consume cuota en cada carga.
 *
 * Las fotos de perfil de los autores no se republican: son imágenes
 * personales alojadas en servidores de Google. Ver components/people/Resenia.js.
 */

/**
 * Interruptor de vista previa.
 * En false se publican las reseñas reales del array `reseñas`.
 */
export const USAR_BOCETO = false;

/**
 * Formato de cada reseña:
 * {
 *   autor: "Nombre tal como figura en Google",
 *   puntuacion: 5,
 *   texto: "Transcripción literal, sin editar.",
 *   fecha: "2026-01-15",   // ISO. Opcional: si falta, no se muestra.
 *
 *   // Los tres que siguen reproducen lo que muestra la ficha de
 *   // Google y los trajo el diseño de diciembre de 2026:
 *   inicial: "#e8710a",    // el color del círculo con la inicial
 *   guiaLocal: true,       // la chapita de Local Guide sobre el círculo
 *   detalle: "Local Guide · 11 opiniones · 30 fotos",
 *   fotos: [{ archivo, encuadre, alt }],  // las que subió con su reseña
 * }
 *
 * Sobre las fechas: Google no muestra la fecha exacta en su ficha, sino
 * cuánto tiempo pasó ("hace 7 meses"). Se convirtieron a mes y año, que es
 * lo único que se publica. El día 15 es un relleno para poder guardarlas
 * en formato ISO; no se muestra en ningún lado.
 */
export const reseñas = [
  {
    autor: "Sonia Veronica Kucharczuk",
    puntuacion: 5,
    fecha: "2026-01-15",
    inicial: "#a142f4",
    detalle: "2 opiniones · 3 fotos",
    fotos: [
      {
        archivo: "sonia-1.jpg",
        encuadre: "50% 55%",
        alt: "Foto de la reseña de Sonia Veronica Kucharczuk",
      },
    ],
    texto: `Foto Evolución fue mucho más que una escuela para mí. Durante dos años encontré un espacio de aprendizaje y crecimiento.
Los profesores, unos genios, transmiten su pasión por la fotografía acompañando constantemente y brindando motivación en cada clase y en cada práctica.
Destaco la calidad humana, la dedicación y el profesionalismo.
Me llevo conocimientos, mucho más de lo que pensaba, y también personas excelentes.
Agradecida por todo lo aprendido y por haber sido parte de esta escuela. Sin dudas, un lugar que me marcó y que recomiendo.
Gracias miles foto evolución! 🫶`,
  },
  {
    autor: "Klaas Jan Sant",
    puntuacion: 5,
    fecha: "2026-01-15",
    inicial: "#6b7683",
    texto: `Dos años, aprendiendo a full el mundo maravilloso de fotografia! El curso forma un muy buen balance entre la teoría (el porque), la practica (el como hacer) de cada tema de fotografia y los ejercicios / tareas que tenes que hacer afuera de la escuela.
Los profesores son unos genios que, con su amplia experiencia, dan ejemplos para facilitar la toma de fotos en cualquier tema (muchos Tips & Tricks alucinantes).
La verdad es que volaron estos dos años y recontra valio la pena la inversion! Muy recomendable!`,
  },
  {
    autor: "Naty Alarcón",
    puntuacion: 5,
    fecha: "2025-08-15",
    inicial: "#e8710a",
    guiaLocal: true,
    detalle: "Local Guide · 11 opiniones · 30 fotos",
    fotos: [
      { archivo: "naty-1.jpg", encuadre: "50% 35%", alt: "Foto de la reseña de Naty Alarcón" },
      { archivo: "naty-2.jpg", encuadre: "50% 40%", alt: "Foto de la reseña de Naty Alarcón" },
      { archivo: "naty-3.jpg", encuadre: "50% 50%", alt: "Foto de la reseña de Naty Alarcón" },
    ],
    texto: `Mi experiencia en foto evolución fue hermosa, desde que decidí aprender fotografía sabia que era el lugar correcto.
Pablo y omar (los profes) siempre muy respetuosos, dispuestos a explicarnos y la mejor onda.
Las prácticas siempre interesantes que no me daban ganas de faltar nunca.
Por lejos la mejor escuela de zona oeste 😊 foto evolución gracias por este hermoso camino recorrido junto a ustedes🤗`,
  },
  {
    autor: "Analia Quiroga",
    puntuacion: 5,
    fecha: "2026-01-15",
    inicial: "#1a73e8",
    /* Los puntos suspensivos del final venían del recorte con que Google
       muestra las reseñas largas en su ficha, no del texto original. */
    texto:
      "Escuela de fotografía super recomendable, desde el primer dia se nota q todo lo hacen con mucho amor, fueron 2 años de un increible aprendizaje, si t gusta la fotografía este es el lugar ideal. Gracias por estos años compartidos🫶",
  },
  {
    autor: "Sofi Espinoza",
    puntuacion: 5,
    fecha: "2024-08-15",
    inicial: "#1e8e3e",
    texto:
      "Es una increíble escuela!! Mi experiencia ahí fue hermosa, aprendí no solo a fotografiar. Los profesores son muy amables y pacientes. Me recibí hace poco de fotógrafa profesional, foto evolución es una escuela muy recomendable donde aprender y recibirte",
  },
  {
    autor: "Aldana Albamonte",
    puntuacion: 5,
    fecha: "2026-01-15",
    inicial: "#d93025",
    texto: `Cada paso dejó huella.
Esta escuela fue aprendizaje, errores, crecimiento y mucha humanidad.
Me llevo herramientas, pero sobre todo personas, miradas amorosas y un espacio donde aprender fue también sentirse acompañado. Gracias 🙏🏻 por estos dos años 🫶🏻✨🌸
Abrazo a todo el equipo.
Súper recomendables`,
  },
];

/** Contenido de ejemplo, solo para probar el diseño. No publicar. */
export const reseñasBoceto = [
  {
    autor: "Nombre Apellido",
    puntuacion: 5,
    texto:
      "Texto de ejemplo para ver cómo se acomoda una reseña de largo medio dentro de la tarjeta.",
  },
];

/** Lo que efectivamente se muestra. */
export const reseñasVisibles = USAR_BOCETO ? reseñasBoceto : reseñas;

export const hayReseñas = reseñasVisibles.length > 0;

/** Datos de la ficha de Google Business. */
export const resumenGoogle = {
  puntuacion: 4.9,
  cantidad: 153,
  /* URL completa a la pestaña de opiniones, no derivada de
     site.fichaGoogle: lo que va después de `data=` lleva contadores
     internos, así que concatenarle un sufijo a otra URL la rompe.
     Sin los parámetros de sesión que agrega el navegador.

     Las coordenadas son las de Morón, igual que en site.fichaGoogle: el
     identificador del lugar es el mismo, y lo único que cambian es
     dónde se centra el mapa al abrirlo. */
  url: "https://www.google.com/maps/place/Foto+Evoluci%C3%B3n+-+Escuela+de+Fotograf%C3%ADa/@-34.6486826,-58.6200533,17z/data=!4m8!3m7!1s0x95bcbf51388fe651:0x42632d05429719c!8m2!3d-34.6486826!4d-58.6174784!9m1!1b1!16s%2Fg%2F11b5w1ntrs",
};

export const hayResumen =
  resumenGoogle.puntuacion !== null && resumenGoogle.cantidad !== null;

/**
 * Color de fondo del avatar, derivado del nombre.
 *
 * Siempre el mismo color para la misma persona.
 *
 * Son tres y no cinco: antes había dos tonos derivados —un negro más
 * claro y un celeste más oscuro— que no figuran en la paleta que pasó
 * el cliente. Ahora se usan únicamente los colores de la identidad, en
 * las tres combinaciones que dan contraste suficiente entre el fondo y
 * la inicial.
 *
 * Van escritos y no como variables CSS porque se aplican por estilo en
 * línea desde el componente.
 */
const TONOS = [
  { fondo: "#262b30", texto: "#47aee9" },
  { fondo: "#47aee9", texto: "#262b30" },
  { fondo: "#7a848d", texto: "#e8ecee" },
];

export function tonoAvatar(nombre) {
  let suma = 0;
  for (const caracter of nombre) suma += caracter.codePointAt(0);
  return TONOS[suma % TONOS.length];
}

export function inicialesAutor(nombre) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

/** "marzo de 2025" a partir del ISO. Devuelve null si no hay fecha. */
export function fechaLegible(iso) {
  if (!iso) return null;
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
  });
}
