import Link from "next/link";
import DatosEstructurados from "@/components/DatosEstructurados";
import { migas as migasJsonLd } from "@/lib/structured-data";
import { etiquetaDeRuta } from "@/content/navigation";
import estilos from "./Migas.module.css";

/**
 * El rastro de navegación: dónde está parada la persona dentro del sitio.
 *
 * Por defecto **solo emite el dato que lee Google**, sin dibujar nada.
 * Con `visible` además muestra el rastro en pantalla.
 *
 * Se probó mostrarlo en todas las páginas y no funcionó: la navbar
 * flotante ya ocupa esa franja y el rastro quedaba apretado contra
 * ella, con demasiado aire alrededor. Hoy se ve solo en las páginas de
 * curso, que son las que están a dos niveles de profundidad y donde
 * realmente ayuda a volver.
 *
 * En los dos casos el dato sale de la misma lista. Antes eran dos cosas separadas —el `<nav>` escrito a mano en la
 * página de curso y el helper `migas()` llamado aparte— y con el tiempo
 * eso se desincroniza: alguien cambia un nombre en pantalla y el marcado
 * queda diciendo otra cosa. Con una sola fuente no puede pasar.
 *
 * En Google hace que el resultado muestre la ruta
 * —fotoevolucion.com.ar › cursos › inicial— en lugar de la URL cruda, y
 * le explica que una página cuelga de otra.
 *
 * El último tramo es la página actual: va sin enlace, porque un enlace a
 * donde ya estás no lleva a ningún lado.
 *
 * No se usa en la portada: ahí no hay rastro que mostrar.
 *
 * Cada tramo se pasa como { href } y el nombre sale de la navegación,
 * para que el menú y la miga digan lo mismo. Solo hace falta escribir el
 * nombre a mano cuando la ruta no está en ningún menú, como las páginas
 * de cada curso.
 */
export default function Migas({ items, visible = false }) {
  if (!items?.length) return null;

  /* "Inicio" va siempre primero. Google lo pide para armar la jerarquía
     completa, y en pantalla da la salida más útil de cualquier página. */
  const ruta = [{ href: "/" }, ...items].map((item) => ({
    href: item.href,
    nombre: item.nombre ?? etiquetaDeRuta(item.href) ?? item.href,
  }));
  const ultimo = ruta.length - 1;

  const datos = <DatosEstructurados datos={migasJsonLd(ruta)} />;

  if (!visible) return datos;

  return (
    <>
      {datos}

      <nav aria-label="Migas de pan" className={estilos.migas}>
        <ol>
          {ruta.map((item, indice) => (
            <li key={item.href}>
              {indice === ultimo ? (
                <span aria-current="page">{item.nombre}</span>
              ) : (
                <>
                  <Link href={item.href}>{item.nombre}</Link>
                  <span className={estilos.separador} aria-hidden="true">
                    /
                  </span>
                </>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
