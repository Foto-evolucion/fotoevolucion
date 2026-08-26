/**
 * Director y equipo docente.
 *
 * IMPORTANTE — los tres docentes de los bocetos (María González, Carlos
 * Ruiz y Laura Méndez) eran inventados por la herramienta de prototipado,
 * igual que sus especialidades. No se migraron.
 *
 * Mientras `staff` esté vacío, la sección de equipo no se renderiza en
 * ninguna página: preferimos que falte a que aparezca gente que no existe.
 */

export const director = {
  nombre: "Omar Perera",
  rol: "Director",
  imagen: "directorRetrato",

  /* Texto de presentación tomado del boceto, sin las credenciales que
     hay que verificar. */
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

/** PENDIENTE_CLIENTE: nombre, especialidad, bio y retrato de cada docente. */
export const staff = [];

export const hayStaff = staff.length > 0;
