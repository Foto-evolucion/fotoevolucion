/**
 * Director y equipo de Foto Evolución.
 *
 * Datos provistos por la escuela. Los tres docentes que traían los
 * bocetos (María González, Carlos Ruiz y Laura Méndez) eran inventados
 * por la herramienta de prototipado y no se migraron.
 *
 * PENDIENTE_CLIENTE: faltan los retratos de todo el equipo. Mientras una
 * foto no esté cargada se dibuja un placeholder con las iniciales, así la
 * grilla se ve completa y ordenada en vez de con huecos.
 */

export const director = {
  nombre: "Omar Perera",
  rol: "Director",
  especialidad: "Director de la escuela y fotógrafo profesional",
  imagen: "directorRetrato",

  parrafos: [
    "Soy Omar Perera, director de Foto Evolución. Dediqué mi vida a la fotografía y a formar a quienes se acercan a ella, y desde hace más de tres décadas dirijo esta escuela en Castelar.",
    "Hoy trabajo junto a un equipo de profesionales que comparten la misma idea: que se aprende fotografía haciendo fotos, con acompañamiento cercano y devoluciones honestas.",
  ],

  /**
   * PENDIENTE_CLIENTE — verificar textualmente con Omar antes de publicar.
   *
   * Los bocetos afirmaban que fue "profesor titular en la Universidad
   * Nacional de Quilmes" y "docente en la Escuela de Artes Visuales del
   * Ministerio de Cultura de la Nación". Son credenciales concretas y
   * verificables por cualquiera, y el brief prohíbe inventar trayectoria,
   * así que no se publican hasta que él las confirme palabra por palabra
   * (cargo exacto, institución y período).
   */
  trayectoria: [],

  obras: ["directorObra1", "directorObra2"],
};

/**
 * Equipo. El orden es el que se muestra: primero el director, después el
 * cuerpo docente, y al final los roles de apoyo.
 *
 * `imagen` es la clave en content/imagenes.js.
 * `bio` es opcional: PENDIENTE_CLIENTE para todos.
 */
export const staff = [
  {
    nombre: "Omar Perera",
    especialidad: "Director y fotógrafo profesional",
    imagen: "staffOmarPerera",
    grupo: "direccion",
    /* Tiene página propia con su trayectoria. */
    enlace: "/director",
  },
  {
    nombre: "Pablo Brusco",
    especialidad: "Profesor",
    imagen: "staffPabloBrusco",
    grupo: "docentes",
  },
  {
    nombre: "Soledad Pucciarelli",
    especialidad: "Profesora",
    imagen: "staffSoledadPucciarelli",
    grupo: "docentes",
  },
  {
    nombre: "César Llull",
    especialidad: "Profesor",
    imagen: "staffCesarLlull",
    grupo: "docentes",
  },
  {
    nombre: "Paula Olivieri",
    especialidad: "Profesora",
    imagen: "staffPaulaOlivieri",
    grupo: "docentes",
  },
  {
    nombre: "Manuel Perera",
    especialidad: "Fotógrafo profesional, community manager y creador de contenido",
    imagen: "staffManuelPerera",
    grupo: "equipo",
  },
  {
    nombre: "Nicolás Córdoba",
    especialidad: "Asesor de marketing digital",
    imagen: "staffNicolasCordoba",
    grupo: "equipo",
  },
];

export const hayStaff = staff.length > 0;

/**
 * Mientras la trayectoria de Omar no esté confirmada, su página no tiene
 * esa sección. Los botones que llevan ahí usan esto para no prometer algo
 * que la página todavía no muestra: cuando se cargue la trayectoria, el
 * texto vuelve solo a "Conocé su trayectoria".
 */
export const hayTrayectoria = director.trayectoria.length > 0;

export const ctaDirector = hayTrayectoria
  ? "Conocé su trayectoria"
  : "Conocé al director";

/** Agrupa el equipo para poder mostrarlo por área. */
export const grupos = [
  { clave: "direccion", titulo: "Dirección" },
  { clave: "docentes", titulo: "Cuerpo docente" },
  { clave: "equipo", titulo: "Equipo" },
];

export function staffPorGrupo(clave) {
  return staff.filter((persona) => persona.grupo === clave);
}

/** Iniciales para el placeholder mientras no haya retrato. */
export function iniciales(nombre) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}
