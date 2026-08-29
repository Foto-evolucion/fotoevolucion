import Link from "next/link";
import DatosEstructurados from "@/components/DatosEstructurados";
import { migas as migasJsonLd } from "@/lib/structured-data";
import estilos from "./Migas.module.css";

/**
 * El rastro de navegación: dónde está parada la persona dentro del sitio.
 *
 * Dibuja el rastro visible Y emite el dato que lee Google, desde la misma
 * lista. Antes eran dos cosas separadas —el `<nav>` escrito a mano en la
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
 */
export default function Migas({ items }) {
  if (!items?.length) return null;

  /* "Inicio" va siempre primero. Google lo pide para armar la jerarquía
     completa, y en pantalla da la salida más útil de cualquier página. */
  const ruta = [{ nombre: "Inicio", href: "/" }, ...items];
  const ultimo = ruta.length - 1;

  return (
    <>
      <DatosEstructurados datos={migasJsonLd(ruta)} />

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
