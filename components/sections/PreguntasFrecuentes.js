import Link from "next/link";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import { preguntas } from "@/content/faq";
import estilos from "./PreguntasFrecuentes.module.css";

/**
 * Preguntas frecuentes.
 *
 * Usa <details> nativo en lugar de un acordeón hecho a mano: ya trae el
 * abrir y cerrar, funciona con teclado, y el navegador expande el bloque
 * al buscar texto dentro de la página. Cero JavaScript.
 *
 * El contenido queda en el HTML aunque el bloque esté cerrado, así que
 * los buscadores lo leen igual.
 *
 * Se usa en dos lugares con distinto papel:
 *
 *   /preguntas-frecuentes  todas, y ahí vive el FAQPage de los datos
 *                          estructurados.
 *   /cursos                un resumen que enlaza a la página completa.
 *                          Sin marcado: declarar el FAQPage en dos
 *                          páginas cuenta como contenido duplicado.
 */
export default function PreguntasFrecuentes({
  titulo = "Preguntas frecuentes",
  bajada = "Las dudas que más nos llegan antes de arrancar.",
  /* La página propia ya tiene su h1 y su bajada: ahí el bloque va suelto. */
  sinEncabezado = false,
  /* Cuántas mostrar. Sin límite, todas. */
  limite,
  /* Enlace a la página completa, cuando esto es un resumen. */
  enlaceMas = false,
  /* Cuando va dentro de una franja que ya aporta su propio espaciado. */
  sinRelleno = false,
}) {
  if (!preguntas.length) return null;

  const visibles = limite ? preguntas.slice(0, limite) : preguntas;
  const restantes = preguntas.length - visibles.length;

  return (
    <section
      className={`contenedor ${sinRelleno ? "" : estilos.seccion}`}
    >
      {!sinEncabezado && (
        <TituloSeccion
          eyebrow="Antes de empezar"
          titulo={titulo}
          bajada={bajada}
          className={estilos.titulo}
        />
      )}

      <ul className={estilos.lista}>
        {visibles.map((item, indice) => (
          <Reveal as="li" key={item.pregunta} demora={indice * 40}>
            <details className={estilos.item}>
              <summary className={estilos.pregunta}>
                <span>{item.pregunta}</span>
                <span className={estilos.signo} aria-hidden="true" />
              </summary>
              <p className={estilos.respuesta}>{item.respuesta}</p>
            </details>
          </Reveal>
        ))}
      </ul>

      {enlaceMas && restantes > 0 && (
        <Link className={estilos.verTodas} href="/preguntas-frecuentes">
          Ver las {preguntas.length} preguntas frecuentes →
        </Link>
      )}
    </section>
  );
}
