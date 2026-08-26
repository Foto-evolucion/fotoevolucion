/**
 * Inserta un bloque JSON-LD en la página.
 *
 * El contenido lo generan las funciones de lib/structured-data.js a
 * partir de datos que ya están en el proyecto, así que no hay texto libre
 * de terceros acá dentro. Aun así el JSON se serializa escapando "<" para
 * cerrar cualquier posibilidad de romper la etiqueta script.
 */
export default function DatosEstructurados({ datos }) {
  if (!datos) return null;

  const json = JSON.stringify(datos).replaceAll("<", "\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
