import Link from "next/link";
import { planes } from "@/content/courses";
import estilos from "./ElegiTuPlan.module.css";

/**
 * Los dos caminos: un curso suelto o la carrera completa.
 *
 * Dos tarjetas de vidrio sobre una foto grupal muy bajada, con el
 * fundido a negro arriba y abajo que las empalma con las secciones
 * vecinas. Todo estático: no hay nada que explicar en JavaScript.
 */
export default function ElegiTuPlan() {
  return (
    <section className={estilos.seccion}>
      <div className={estilos.contenido}>
        <p className={estilos.bajada}>¿Curso o Carrera?</p>
        <h2 className={estilos.titulo}>Elegí tu plan más adecuado</h2>

        <div className={estilos.grilla}>
          {planes.map((plan) => (
            <article key={plan.id} className={estilos.plan} id={plan.id}>
              <h3>{plan.titulo}</h3>
              <p>
                {plan.texto[0]}
                <br />
                {plan.texto[1]}
              </p>
              <Link className={estilos.verMas} href={plan.href}>
                Ver más
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
