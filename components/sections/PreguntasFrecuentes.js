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
 */
export default function PreguntasFrecuentes({
  titulo = "Preguntas frecuentes",
  bajada = "Las dudas que más nos llegan antes de arrancar.",
}) {
  if (!preguntas.length) return null;

  return (
    <section className={`contenedor ${estilos.seccion}`}>
      <TituloSeccion
        eyebrow="Antes de empezar"
        titulo={titulo}
        bajada={bajada}
        className={estilos.titulo}
      />

      <ul className={estilos.lista}>
        {preguntas.map((item, indice) => (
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
    </section>
  );
}
