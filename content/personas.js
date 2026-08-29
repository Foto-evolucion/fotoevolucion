/**
 * Director y equipo de Foto Evolución.
 *
 * Datos provistos por la escuela. Los tres docentes que traían los
 * bocetos (María González, Carlos Ruiz y Laura Méndez) eran inventados
 * por la herramienta de prototipado y no se migraron.
 *
 * Los seis retratos están cargados. Si algún día se suma alguien y su foto
 * todavía no llegó, su ficha muestra las iniciales sobre fondo oscuro en
 * lugar de un hueco, así la grilla se mantiene prolija.
 */

export const director = {
  nombre: "Omar Perera",
  rol: "Director",
  instagram: "https://www.instagram.com/omarpereraph",
  especialidad: "Director de la escuela y fotógrafo profesional",
  imagen: "directorRetrato",

  parrafos: [
    "Soy Omar Perera, director de Foto Evolución. Dediqué mi vida a la fotografía y a formar a quienes se acercan a ella, y desde hace tres décadas y media enseño en esta escuela de Castelar.",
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
 * Equipo. El orden del array es el que se ve en pantalla y lo define la
 * escuela, no un criterio alfabético ni de antigüedad. Paula Olivieri va
 * última mientras no tengamos su Instagram: así la única ficha sin enlace
 * queda al final de la grilla y no cortando la fila.
 *
 * `imagen` es la clave en content/imagenes.js.
 * `instagram` es opcional: si falta, la ficha no muestra el enlace.
 * `bio` es opcional y hoy no la tiene nadie: si la escuela quiere sumar una
 * reseña breve de cada docente, se agrega el campo y aparece sola.
 */
/**
 * PENDIENTE_CLIENTE — la bio de cada docente.
 *
 * ⚠️ AHORA TIENEN LOREM IPSUM, solo para ver el diseño. Hay que sacarlo
 * antes de publicar, o reemplazarlo por las bios reales.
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
 * Importa para buscadores: /staff tiene hoy 151 palabras y no puede
 * competir por "profesores de fotografía en zona oeste". Con seis bios
 * pasa a ser una página con contenido propio.
 */
export const staff = [
  /* El orden y la especialidad de cada uno los definió la escuela: van
     numerados en el nombre de archivo de su foto. */
  {
    nombre: "Omar Perera",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente cuando la escuela nos la pase: qué fotografía, desde cuándo y qué da en la escuela.",
    instagram: "https://www.instagram.com/omarpereraph",
    especialidad: "Director y fotógrafo profesional",
    imagen: "staffOmarPerera",
    grupo: "direccion",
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
    grupo: "docentes",
  },
  {
    nombre: "Manuel Perera",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente: qué tipo de fotografía hace y qué da en la escuela.",
    instagram: "https://www.instagram.com/staker.ph",
    especialidad: "Fotógrafo profesional y administrador general",
    imagen: "staffManuelPerera",
    grupo: "docentes",
  },
  {
    nombre: "Soledad Pucciarelli",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Texto temporal para ver el diseño, a reemplazar por la descripción real del docente.",
    instagram: "https://www.instagram.com/sole.pucciarelli",
    especialidad: "Fotógrafa de eventos sociales",
    imagen: "staffSoledadPucciarelli",
    grupo: "docentes",
  },
  {
    nombre: "César Llull",
    /* TEMPORAL: relleno para ver el diseño. Sacar antes de publicar. */
    bio:
      "Bio de prueba. Este texto es un relleno temporal para ver cómo queda el diseño. Acá va la descripción real de cada docente cuando la escuela nos la pase.",
    instagram: "https://www.instagram.com/cesarllull",
    especialidad: "Especialista en iluminación",
    imagen: "staffCesarLlull",
    grupo: "docentes",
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
    grupo: "docentes",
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
];

export function staffPorGrupo(clave) {
  return staff.filter((persona) => persona.grupo === clave);
}

/**
 * "@usuario" a partir de la URL del perfil.
 *
 * Mostrarlo en vez de un ícono suelto tiene dos ventajas: se ve —un ícono
 * chico y gris al lado de un nombre en negrita se pierde— y le dice a la
 * persona a qué cuenta va antes de hacer clic.
 */
export function usuarioInstagram(url) {
  if (!url) return null;
  const limpio = url.replace(/\/+$/, "");
  return `@${limpio.slice(limpio.lastIndexOf("/") + 1)}`;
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
