import Link from "next/link";
import Image from "next/image";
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
      {/* La foto del fondo. Estuvo como `background-image` de un
          pseudoelemento y por ahí no pasa el optimizador: se bajaba el
          archivo entero, 279 KB, igual en un monitor que en un teléfono.
          Como elemento, se sirve del tamaño que hace falta y en AVIF.
          El fundido que la apaga arriba y abajo sigue en `::after`. */}
      <Image
        className={estilos.fondo}
        src="/images/planes/grupo.jpg"
        alt=""
        fill
        sizes="100vw"
      />
      <div className={estilos.contenido}>
        <p className={estilos.bajada}>¿Curso o Carrera?</p>
        <h2 className={estilos.titulo}>Elegí tu plan más adecuado</h2>

        <div className={estilos.grilla}>
          {planes.map((plan) => (
            <article key={plan.id} className={estilos.plan} id={plan.id}>
              <h3>{plan.titulo}</h3>
              <p>
                {plan.texto[0]}{" "}
                <br />
                {plan.texto[1]}
              </p>
              {/*
                El texto visible dice «Ver más» porque así lo dice la
                maqueta, y eso no se toca. Lo que falta es el contexto:
                en pantalla se entiende por la tarjeta en la que está,
                pero quien navega salteando de enlace en enlace —un
                lector de pantalla tiene ese atajo— escucha «Ver más,
                Ver más» sin saber hacia dónde va ninguno.

                El `aria-label` le pone nombre sin cambiar lo que se ve.
                La maqueta usa el mismo recurso en el enlace a las
                opiniones de Google, así que tampoco es ajeno al diseño.
              */}
              <Link
                className={estilos.verMas}
                href={plan.href}
                aria-label={`Ver más sobre ${plan.titulo}`}
              >
                Ver más
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
