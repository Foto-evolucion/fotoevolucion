import estilos from "./contacto.module.css";

/**
 * Contacto es la única página clara del sitio.
 *
 * El tono va acá, en un layout propio, y no dentro de la página: tiene
 * que envolver todo el contenido para que el fondo llegue de borde a
 * borde, y así la barra de navegación —que lo consulta por la ruta, en
 * lib/tono.js— y la página dicen lo mismo sin tener que avisarse.
 *
 * Acá va el fondo y nada más. Los márgenes y las medidas van en
 * `.pagina`, dentro de page.js: puestos en los dos, se suman.
 */
export default function LayoutContacto({ children }) {
  return (
    <div data-tono="claro" className={estilos.fondo}>
      {children}
    </div>
  );
}
