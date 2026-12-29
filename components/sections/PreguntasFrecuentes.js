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
  /* Agrupa los <details> para que solo uno quede abierto. Tiene que ser
     distinto en cada página, o dos listas separadas se pisarían. */
  grupo = "faq",
  /* En su página propia el encabezado es el h1. */
  nivelTitulo = "h2",
  tamanoTitulo = "normal",
}) {
  if (!preguntas.length) return null;

  const visibles = limite ? preguntas.slice(0, limite) : preguntas;
  const restantes = preguntas.length - visibles.length;

  /*
    Los títulos de adentro de una respuesta cuelgan del encabezado de la
    sección, así que su nivel depende de cuál sea ese.

    Estaban fijos en `h3`, y eso funcionaba en la portada, donde el
    encabezado es un `h2`. Pero en /preguntas-frecuentes el encabezado es
    el `h1` de la página, y entonces el documento saltaba de h1 a h3 sin
    pasar por h2. Un lector de pantalla que navega por títulos se pierde
    un nivel, y los rastreadores leen la jerarquía igual que él.
  */
  const NivelBloque = nivelTitulo === "h1" ? "h2" : "h3";

  return (
    <section
      className={`contenedor ${sinRelleno ? "" : estilos.seccion}`}
    >
      {!sinEncabezado && (
        <TituloSeccion
          eyebrow="Antes de empezar"
          titulo={titulo}
          bajada={bajada}
          nivel={nivelTitulo}
          tamano={tamanoTitulo}
          className={estilos.titulo}
        />
      )}

      <ul className={estilos.lista}>
        {visibles.map((item, indice) => (
          <Reveal as="li" key={item.pregunta} demora={indice * 40}>
            {/* `name` agrupa los desplegables: al abrir uno el navegador
                cierra el anterior, como un grupo de radio buttons. Sin
                JavaScript. En navegadores viejos se abren varios, que es
                el comportamiento que había hasta ahora. */}
            <details className={estilos.item} name={grupo}>
              <summary className={estilos.pregunta}>
                <span>{item.pregunta}</span>
                <span className={estilos.signo} aria-hidden="true" />
              </summary>

              {item.detalle ? (
                <div className={estilos.respuesta}>
                  <p>{item.detalle.intro}</p>

                  {item.detalle.bloques.map((bloque) => (
                    <div key={bloque.titulo} className={estilos.bloque}>
                      <NivelBloque className={estilos.bloqueTitulo}>
                        {bloque.titulo}
                      </NivelBloque>
                      <ol className={estilos.condiciones}>
                        {bloque.puntos.map((punto) => (
                          <li key={punto}>{punto}</li>
                        ))}
                      </ol>
                      {bloque.nota && (
                        <p className={estilos.nota}>{bloque.nota}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className={estilos.respuesta}>{item.respuesta}</p>
              )}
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
