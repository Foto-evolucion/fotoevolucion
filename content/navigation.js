/**
 * Fuente única de la navegación.
 * La Navbar, el menú mobile y el footer leen de acá: agregar o sacar
 * una sección es editar este array y nada más.
 */

export const navegacion = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/instituto", etiqueta: "Instituto" },
  { href: "/cursos", etiqueta: "Cursos" },
  { href: "/carrera", etiqueta: "Carrera" },
  { href: "/workshops", etiqueta: "Workshops" },
  { href: "/staff", etiqueta: "Staff" },
  { href: "/galeria", etiqueta: "Galería" },
  { href: "/contacto", etiqueta: "Contacto" },
];

/**
 * Enlaces legales del pie.
 *
 * Los Términos y Condiciones no están acá a propósito: no son públicos.
 * La escuela los envía por WhatsApp cuando alguien decide inscribirse, y
 * se leen dentro del flujo de /inscripcion.
 */
export const legales = [
  { href: "/politica-de-privacidad", etiqueta: "Política de privacidad" },
];

/**
 * Marca el ítem activo. "/" solo coincide exacto; el resto también
 * con sus rutas hijas, para que /cursos/inicial ilumine "Cursos".
 */
export function esRutaActiva(href, rutaActual) {
  if (href === "/") return rutaActual === "/";
  return rutaActual === href || rutaActual.startsWith(`${href}/`);
}
